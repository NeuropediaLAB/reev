"""Tests for the case archive endpoints (re-analysis run history)."""

import uuid
from datetime import datetime, timezone

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.models.casearchive import AcmgAssessment, CaseVariant, ReanalysisRun
from app.models.user import User
from tests.conftest import UserChoice

#: Shortcut for regular user.
REGUL = UserChoice.REGULAR


async def _seed_case(client_user: TestClient, pseudonym: str = "case") -> uuid.UUID:
    """Create a case owned by the current user; return its id."""
    response = client_user.post(
        f"{settings.API_V1_STR}/caseinfo/create/",
        json={"pseudonym": pseudonym, "age_of_onset_month": 20},
    )
    assert response.status_code == 200
    # The create response_model (CaseInfoCreate) does not expose the id, so read
    # it back from the list endpoint, keyed by pseudonym.
    response_list = client_user.get(f"{settings.API_V1_STR}/caseinfo/list/")
    assert response_list.status_code == 200
    cases = {c["pseudonym"]: c["id"] for c in response_list.json()}
    return uuid.UUID(cases[pseudonym])


async def _add_run_for_case(
    db_session: AsyncSession,
    case_id: uuid.UUID,
    user_id: uuid.UUID,
    *,
    obj_id: str = "grch37-1-123-A-C",
    started_at: datetime | None = None,
) -> uuid.UUID:
    """Follow a variant, run a re-analysis and assess it; return the run id.

    The archive models have no create endpoint that works without the ACMG
    service, so the rows are written directly to the test session.
    """
    variant_id = uuid.uuid4()
    run_id = uuid.uuid4()
    run_kwargs = {}
    if started_at is not None:
        run_kwargs["started_at"] = started_at
    db_session.add_all(
        [
            CaseVariant(
                id=variant_id,
                case_info=case_id,
                user=user_id,
                obj_type="seqvar",
                obj_id=obj_id,
            ),
            ReanalysisRun(
                id=run_id,
                trigger="manual",
                status="success",
                n_variants=1,
                **run_kwargs,
            ),
            AcmgAssessment(
                case_variant=variant_id,
                run=run_id,
                acmg_class="Pathogenic",
            ),
        ]
    )
    await db_session.commit()
    return run_id


# ------------------------------------------------------------------------------
# /api/v1/casearchive/{case_id}/runs
# ------------------------------------------------------------------------------


@pytest.mark.anyio
@pytest.mark.parametrize("test_user, client_user", [(REGUL, REGUL)], indirect=True)
async def test_list_case_runs(
    db_session: AsyncSession,
    client_user: TestClient,
    test_user: User,
):
    """Test listing the re-analysis runs that touched a case."""
    # arrange:
    case_id = await _seed_case(client_user)
    run_id = await _add_run_for_case(db_session, case_id, test_user.id)
    # act:
    response = client_user.get(f"{settings.API_V1_STR}/casearchive/{case_id}/runs")
    # assert:
    assert response.status_code == 200
    runs = response.json()
    assert len(runs) == 1
    assert runs[0]["id"] == str(run_id)
    assert runs[0]["trigger"] == "manual"
    assert runs[0]["status"] == "success"
    assert runs[0]["n_variants"] == 1


@pytest.mark.anyio
@pytest.mark.parametrize("test_user, client_user", [(REGUL, REGUL)], indirect=True)
async def test_list_case_runs_newest_first(
    db_session: AsyncSession,
    client_user: TestClient,
    test_user: User,
):
    """Test that runs are returned newest first."""
    # arrange:
    case_id = await _seed_case(client_user)
    old_id = await _add_run_for_case(
        db_session,
        case_id,
        test_user.id,
        obj_id="grch37-1-100-A-C",
        started_at=datetime(2024, 1, 1, tzinfo=timezone.utc),
    )
    new_id = await _add_run_for_case(
        db_session,
        case_id,
        test_user.id,
        obj_id="grch37-1-200-A-C",
        started_at=datetime(2024, 6, 1, tzinfo=timezone.utc),
    )
    # act:
    response = client_user.get(f"{settings.API_V1_STR}/casearchive/{case_id}/runs")
    # assert:
    assert response.status_code == 200
    assert [r["id"] for r in response.json()] == [str(new_id), str(old_id)]


@pytest.mark.anyio
@pytest.mark.parametrize("test_user, client_user", [(REGUL, REGUL)], indirect=True)
async def test_list_case_runs_only_own_case(
    db_session: AsyncSession,
    client_user: TestClient,
    test_user: User,
):
    """Test that runs belonging to other cases are not returned."""
    # arrange:
    case_a = await _seed_case(client_user, pseudonym="caseA")
    case_b = await _seed_case(client_user, pseudonym="caseB")
    run_a = await _add_run_for_case(db_session, case_a, test_user.id, obj_id="grch37-1-100-A-C")
    await _add_run_for_case(db_session, case_b, test_user.id, obj_id="grch37-2-100-A-C")
    # act:
    response = client_user.get(f"{settings.API_V1_STR}/casearchive/{case_a}/runs")
    # assert:
    assert response.status_code == 200
    assert [r["id"] for r in response.json()] == [str(run_a)]


@pytest.mark.anyio
@pytest.mark.parametrize("test_user, client_user", [(REGUL, REGUL)], indirect=True)
async def test_list_case_runs_empty(
    db_session: AsyncSession,
    client_user: TestClient,
    test_user: User,
):
    """Test listing runs for a case that has no re-analysis."""
    _ = test_user
    # arrange:
    case_id = await _seed_case(client_user)
    # act:
    response = client_user.get(f"{settings.API_V1_STR}/casearchive/{case_id}/runs")
    # assert:
    assert response.status_code == 200
    assert response.json() == []


@pytest.mark.anyio
@pytest.mark.parametrize("test_user, client_user", [(REGUL, REGUL)], indirect=True)
async def test_list_case_runs_unknown_case(
    db_session: AsyncSession,
    client_user: TestClient,
    test_user: User,
):
    """Test listing runs for a case that does not exist."""
    _ = db_session
    _ = test_user
    # act:
    response = client_user.get(f"{settings.API_V1_STR}/casearchive/{uuid.uuid4()}/runs")
    # assert:
    assert response.status_code == 404
    assert response.json() == {"detail": "Case not found"}


@pytest.mark.anyio
async def test_list_case_runs_anon(db_session: AsyncSession, client: TestClient):
    """Test listing runs as an anonymous user."""
    _ = db_session
    # act:
    response = client.get(f"{settings.API_V1_STR}/casearchive/{uuid.uuid4()}/runs")
    # assert:
    assert response.status_code == 401
    assert response.json() == {"detail": "Unauthorized"}
