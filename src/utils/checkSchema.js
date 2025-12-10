import supabase from './supabase';

export async function checkSubjectsSchema() {
  try {
    // Get one record to see what columns exist
    const { data, error } = await supabase
      .from('subjects')
      .select('*')
      .limit(1);

    if (error) throw error;
    
    if (data && data.length > 0) {
      const columns = Object.keys(data[0]);
      console.log('=== SUBJECTS TABLE SCHEMA ===');
      console.log('Columns:', columns);
      console.log('Sample record:', data[0]);
      return columns;
    }
  } catch (error) {
    console.error('Error checking schema:', error);
  }
}

export async function addMissingColumns() {
  try {
    // Try to add missing columns via RPC or direct insert test
    console.log('Checking if we can insert with different column names...');
    
    // Test with minimal required fields
    const { error } = await supabase
      .from('subjects')
      .insert([{
        subject_name: 'TEST',
      }]);

    if (error) {
      console.error('Insert error:', error.message);
      console.error('Error code:', error.code);
      return false;
    }
    
    console.log('Insert successful with subject_name only');
    return true;
  } catch (error) {
    console.error('Error:', error);
  }
}
