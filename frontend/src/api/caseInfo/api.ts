import { API_V1_BASE_PREFIX } from '@/api/common'
import type { CaseInfo } from '@/stores/caseInfo'

import type { ApiResponse, CaseInfo$Api, FailureInfo } from './types'

/**
 * Access to the caseinfo part of the API.
 */
export class CaseInfoClient {
  private apiBaseUrl: string
  private csrfToken: string | null
  private currentUserId: string | null

  constructor(apiBaseUrl?: string, csrfToken?: string) {
    this.apiBaseUrl = apiBaseUrl ?? API_V1_BASE_PREFIX
    this.csrfToken = csrfToken ?? null
    this.currentUserId = null
  }

  /**
   * Obtains the case information.
   *
   * @returns case information
   */
  async fetchCaseInfo(): Promise<ApiResponse> {
    const url = `${this.apiBaseUrl}caseinfo/get`
    const response = await fetch(url, {
      method: 'GET',
      mode: 'cors',
      credentials: 'include'
    })
    return await response.json()
  }

  /**
   * Obtains all case information records of the current user.
   *
   * Uses the list endpoint on purpose: `/caseinfo/get` answers 404 when the user
   * has no case yet, which browsers log as a failed request in the console. The
   * list endpoint answers 200 with an empty array in that case.
   *
   * @returns list of case information records, or a failure object
   */
  async fetchCaseInfoList(): Promise<CaseInfo$Api[] | FailureInfo> {
    const response = await fetch(`${this.apiBaseUrl}caseinfo/list`, {
      method: 'GET',
      mode: 'cors',
      credentials: 'include'
    })
    return await response.json()
  }

  /**
   * Obtains the case information of the current user, or `null` if none is stored.
   *
   * @returns case information, a failure object, or `null` when no case exists
   */
  async fetchExistingCaseInfo(): Promise<ApiResponse | null> {
    const result = await this.fetchCaseInfoList()
    if (!Array.isArray(result)) {
      return result as FailureInfo
    }
    return result.length === 0 ? null : result[0]
  }

  /**
   * Creates the case information.
   *
   * @param caseInfo case information
   * @returns created case information
   */
  async createCaseInfo(caseInfo: CaseInfo): Promise<ApiResponse> {
    const postData = `{
      "pseudonym": "${caseInfo.pseudonym}",
      "diseases": ${JSON.stringify(caseInfo.diseases)},
      "hpo_terms": ${JSON.stringify(caseInfo.hpoTerms)},
      "inheritance": "${caseInfo.inheritance}",
      "affected_family_members": ${caseInfo.affectedFamilyMembers},
      "sex": "${caseInfo.sex}",
      "age_of_onset_month": ${caseInfo.ageOfOnsetMonths},
      "ethincity": "${caseInfo.ethnicity}",
      "zygosity": "${caseInfo.zygosity}",
      "family_segregation": ${caseInfo.familySegregation}
    }`
    const response = await fetch(`${this.apiBaseUrl}caseinfo/create`, {
      method: 'POST',
      mode: 'cors',
      credentials: 'include',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json'
      },
      body: postData
    })
    return await response.json()
  }

  /**
   * Updates the case information.
   *
   * @param caseInfo case information
   * @param id optional case information id; defaults to the user's first case
   * @returns updated case information
   */
  async updateCaseInfo(caseInfo: CaseInfo, id?: string): Promise<ApiResponse> {
    const postData = `{
      "pseudonym": "${caseInfo.pseudonym}",
      "diseases": ${JSON.stringify(caseInfo.diseases)},
      "hpo_terms": ${JSON.stringify(caseInfo.hpoTerms)},
      "inheritance": "${caseInfo.inheritance}",
      "affected_family_members": ${caseInfo.affectedFamilyMembers},
      "sex": "${caseInfo.sex}",
      "age_of_onset_month": ${caseInfo.ageOfOnsetMonths},
      "ethincity": "${caseInfo.ethnicity}",
      "zygosity": "${caseInfo.zygosity}",
      "family_segregation": ${caseInfo.familySegregation}
    }`
    const url = id
      ? `${this.apiBaseUrl}caseinfo/update?id=${encodeURIComponent(id)}`
      : `${this.apiBaseUrl}caseinfo/update`
    const response = await fetch(url, {
      method: 'PATCH',
      mode: 'cors',
      credentials: 'include',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json'
      },
      body: postData
    })
    return await response.json()
  }

  /**
   * Deletes the case information.
   *
   * @param id optional case information id; defaults to the user's first case
   * @returns deleted case information
   */
  async deleteCaseInfo(id?: string): Promise<ApiResponse> {
    const url = id
      ? `${this.apiBaseUrl}caseinfo/delete?id=${encodeURIComponent(id)}`
      : `${this.apiBaseUrl}caseinfo/delete`
    const response = await fetch(url, {
      method: 'DELETE',
      mode: 'cors',
      credentials: 'include',
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json'
      }
    })
    return await response.json()
  }
}
