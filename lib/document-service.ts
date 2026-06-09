import { supabaseDocsClient } from './supabaseDocsClient';
import { supabaseClient } from './supabaseClient';

export interface DocumentUploadPayload {
  leadId: string;
  employeeId: string;
  employeeUid: string;
  employeeName: string;
  category: string;
  file: File;
}

export async function uploadCustomerDocument(payload: DocumentUploadPayload) {
  const extension = payload.file.name.split('.').pop() ?? 'bin';
  const filePath = `${payload.leadId}/${Date.now()}_${payload.employeeUid}_${payload.category}.${extension}`;

  const { data: uploadData, error: uploadError } = await supabaseDocsClient.storage
    .from('customer-documents')
    .upload(filePath, payload.file, {
      cacheControl: '3600',
      upsert: false,
      contentType: payload.file.type
    });

  if (uploadError) {
    throw uploadError;
  }

  const { data: publicData, error: publicError } = await supabaseDocsClient.storage
    .from('customer-documents')
    .getPublicUrl(filePath);

  if (publicError) {
    throw publicError;
  }

  const { data: recordData, error: recordError } = await supabaseClient.from('documents').insert([
    {
      lead_id: payload.leadId,
      employee_id: payload.employeeId,
      uploaded_by_uid: payload.employeeUid,
      uploaded_by_name: payload.employeeName,
      file_name: payload.file.name,
      file_path: filePath,
      file_type: payload.file.type,
      category: payload.category,
      storage_url: publicData.publicUrl,
      uploaded_at: new Date().toISOString()
    }
  ]);

  if (recordError) {
    throw recordError;
  }

  return { upload: uploadData, record: recordData };
}
