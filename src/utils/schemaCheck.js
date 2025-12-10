import supabase from './supabase';

export async function getSubjectsSchema() {
  try {
    // Get one record to see all available columns
    const { data, error } = await supabase
      .from('subjects')
      .select('*')
      .limit(1);

    if (error) {
      console.error('Error fetching schema:', error);
      return null;
    }

    if (data && data.length > 0) {
      const columns = Object.keys(data[0]);
      console.log('=== ACTUAL SUBJECTS TABLE COLUMNS ===');
      console.log(JSON.stringify(columns, null, 2));
      console.log('=== SAMPLE DATA ===');
      console.log(JSON.stringify(data[0], null, 2));
      return columns;
    }
    return null;
  } catch (error) {
    console.error('Exception:', error);
    return null;
  }
}

// Call immediately to see schema
if (typeof window !== 'undefined') {
  getSubjectsSchema();
}
