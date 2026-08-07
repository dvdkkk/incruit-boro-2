/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ConsultationFormData {
  name: string;
  phone: string;
  targetJob?: string;
  mainConcern: '서류' | '인적성' | '면접' | '직무설정' | '';
  agreedToPrivacy: boolean;
}

export interface ApiResponse {
  success: boolean;
  message: string;
}
