"""drop bookmarks

Bookmarks are replaced by followed case variants (case archive). The
standalone bookmark feature is removed; existing bookmarks are dropped
without migration to case variants (confirmed by the product owner).

Revision ID: e7b3f9a1c2d4
Revises: c4d2e6b81f0a
Create Date: 2026-12-08 18:30:00.000000+01:00

"""
import fastapi_users_db_sqlalchemy.generics  # noqa
import sqlalchemy as sa

from alembic import op

# revision identifiers, used by Alembic.
revision = "e7b3f9a1c2d4"
down_revision = "c4d2e6b81f0a"
branch_labels = None
depends_on = None


def upgrade():
    # case_variant.bookmark held a FK to bookmarks.id; dropping the column
    # drops that FK constraint automatically in PostgreSQL.
    op.drop_column("case_variant", "bookmark")
    # Remove the standalone bookmarks table and its index.
    op.drop_index(op.f("ix_bookmarks_id"), table_name="bookmarks")
    op.drop_table("bookmarks")
    # Remove the enum type that backed bookmarks.obj_type.
    op.execute("DROP TYPE IF EXISTS bookmarktypes")


def downgrade():
    # Recreate the bookmarks enum type and table.
    bookmarktypes = sa.Enum("seqvar", "strucvar", "gene", name="bookmarktypes")
    bookmarktypes.create(op.get_bind(), checkfirst=True)
    op.create_table(
        "bookmarks",
        sa.Column("id", fastapi_users_db_sqlalchemy.generics.GUID(), nullable=False),
        sa.Column("user", sa.Uuid(), nullable=False),
        sa.Column("obj_type", bookmarktypes, nullable=False),
        sa.Column("obj_id", sa.String(length=255), nullable=False),
        sa.ForeignKeyConstraint(["user"], ["user.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("user", "obj_type", "obj_id", name="uq_bookmark"),
    )
    op.create_index(op.f("ix_bookmarks_id"), "bookmarks", ["id"], unique=False)
    # Recreate the case_variant.bookmark column and its FK.
    op.add_column(
        "case_variant",
        sa.Column("bookmark", fastapi_users_db_sqlalchemy.generics.GUID(), nullable=True),
    )
    op.create_foreign_key(
        "case_variant_bookmark_fkey",
        "case_variant",
        "bookmarks",
        ["bookmark"],
        ["id"],
        ondelete="SET NULL",
    )
