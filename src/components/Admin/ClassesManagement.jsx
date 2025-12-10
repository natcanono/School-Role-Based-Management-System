import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import supabase from '../../utils/supabase';

export default function ClassesManagement() {
  const navigate = useNavigate();
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [teachers, setTeachers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    subject_name: '',
    subject_code: '',
    teacher_name: '',
    section_name: '',
    student_count: '',
    class_schedule: '',
  });

  useEffect(() => {
    fetchClasses();
    fetchTeachers();
  }, []);

  const fetchClasses = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('subjects')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setClasses(data || []);
    } catch (error) {
      console.error('Error fetching classes:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to load classes',
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchTeachers = async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('fullname')
        .eq('role', 'teacher');

      if (error) throw error;
      setTeachers(data || []);
    } catch (error) {
      console.error('Error fetching teachers:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      subject_name: '',
      subject_code: '',
      teacher_name: '',
      section_name: '',
      student_count: '',
      class_schedule: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.subject_name || !formData.teacher_name || !formData.section_name) {
      Swal.fire({
        icon: 'warning',
        title: 'Validation Error',
        text: 'Please fill in all required fields',
      });
      return;
    }

    try {
      // Validate required fields
      if (!formData.subject_name || !formData.subject_code || !formData.teacher_name) {
        Swal.fire({
          icon: 'warning',
          title: 'Validation Error',
          text: 'Please fill in all required fields',
        });
        return;
      }

      // Build data object with only the schema columns
      const dataToSave = {
        subject_name: formData.subject_name,
        subject_code: formData.subject_code,
        teacher_name: formData.teacher_name,
        section_name: formData.section_name || null,
        student_count: formData.student_count ? parseInt(formData.student_count) : 0,
        class_schedule: formData.class_schedule || null,
      };

      console.log('=== SAVING CLASS ===');
      console.log('Data to save:', dataToSave);

      if (editingId) {
        // Update existing class
        console.log('Updating class with ID:', editingId);
        let { error } = await supabase
          .from('subjects')
          .update(dataToSave)
          .eq('id', editingId);

        // If error, try with minimal fields
        if (error) {
          console.error('Update with full data failed, retrying with minimal fields:', error.message);
          const minimalData = {
            subject_name: formData.subject_name,
            subject_code: formData.subject_code,
            teacher_name: formData.teacher_name,
            class_schedule: formData.class_schedule || null,
          };
          const result = await supabase
            .from('subjects')
            .update(minimalData)
            .eq('id', editingId);
          error = result.error;
        }

        if (error) {
          console.error('Update error:', error.message);
          throw error;
        }

        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Class updated successfully',
        });
      } else {
        // Create new class
        console.log('Creating new class');
        let { error } = await supabase
          .from('subjects')
          .insert([dataToSave]);

        // If error, try with minimal fields
        if (error) {
          console.error('Insert with full data failed, retrying with minimal fields:', error.message);
          const minimalData = {
            subject_name: formData.subject_name,
            subject_code: formData.subject_code,
            teacher_name: formData.teacher_name,
            class_schedule: formData.class_schedule || null,
          };
          const result = await supabase
            .from('subjects')
            .insert([minimalData]);
          error = result.error;
        }

        if (error) {
          console.error('Insert error:', error.message);
          throw error;
        }

        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Class created successfully',
        });
      }

      resetForm();
      fetchClasses();
    } catch (error) {
      console.error('Error saving class:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to save class',
      });
    }
  };

  const handleEdit = (classItem) => {
    setFormData({
      subject_name: classItem.subject_name || '',
      subject_code: classItem.subject_code || '',
      teacher_name: classItem.teacher_name || '',
      section_name: classItem.section_name || '',
      student_count: classItem.student_count || '',
      class_schedule: classItem.class_schedule || '',
    });
    setEditingId(classItem.id);
    setShowForm(true);
  };

  const handleDelete = async (id, className) => {
    const result = await Swal.fire({
      icon: 'question',
      title: 'Delete Class?',
      text: `Are you sure you want to delete "${className}"? This action cannot be undone.`,
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, Delete',
      cancelButtonText: 'Cancel',
    });

    if (result.isConfirmed) {
      try {
        const { error } = await supabase
          .from('subjects')
          .delete()
          .eq('id', id);

        if (error) throw error;

        Swal.fire({
          icon: 'success',
          title: 'Deleted',
          text: 'Class has been deleted successfully',
        });

        fetchClasses();
      } catch (error) {
        console.error('Error deleting class:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to delete class',
        });
      }
    }
  };

  const handleViewDetails = (classItem) => {
    navigate(`/admin/classes/${classItem.id}`);
  };

  const filteredClasses = classes.filter(
    (cls) =>
      cls.subject_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.teacher_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.section_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-900 border-t-red-400 mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading classes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-8 bg-linear-to-br from-slate-50 to-slate-100 min-h-screen rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">📚 Classes Management</h1>
          <p className="text-slate-600 mt-2">Create, edit, and manage all classes</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-6 py-3 bg-linear-to-r from-red-600 to-red-500 text-white rounded-lg font-semibold hover:shadow-lg transition"
        >
          + Add Class
        </button>
      </div>

      {/* Add/Edit Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/4                                                                                                                                                                                                                                                                                                                                            0 flex items-center justify-center z-50 min-h-screen" style={{backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)'}}>
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-hidden flex flex-col m-4">
            <div className="sticky top-0 bg-linear-to-r from-red-600 to-red-500 px-8 py-6 flex justify-between items-center shrink-0">
              <h2 className="text-2xl font-bold text-white">
                {editingId ? 'Edit Class' : 'Add New Class'}
              </h2>
              <button
                onClick={resetForm}
                className="text-white hover:bg-red-700 p-2 rounded-lg transition text-2xl"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto scrollbar-hide flex-1 flex flex-col">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Subject Code */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Subject Code <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="subject_code"
                  value={formData.subject_code}
                  onChange={handleInputChange}
                  placeholder="e.g., MATH101"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
                />
              </div>

              {/* Subject Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Subject Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="subject_name"
                  value={formData.subject_name}
                  onChange={handleInputChange}
                  placeholder="e.g., Mathematics 101"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
                />
              </div>

              {/* Teacher Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Teacher <span className="text-red-600">*</span>
                </label>
                <select
                  name="teacher_name"
                  value={formData.teacher_name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
                >
                  <option value="">Select a teacher</option>
                  {teachers.map((teacher) => (
                    <option key={teacher.fullname} value={teacher.fullname}>
                      {teacher.fullname}
                    </option>
                  ))}
                </select>
              </div>

              {/* Section */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Section
                </label>
                <input
                  type="text"
                  name="section_name"
                  value={formData.section_name}
                  onChange={handleInputChange}
                  placeholder="e.g., Block A"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
                />
              </div>

              {/* Student Count */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Student Count
                </label>
                <input
                  type="number"
                  name="student_count"
                  value={formData.student_count}
                  onChange={handleInputChange}
                  placeholder="e.g., 30"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
                />
              </div>

              {/* Class Schedule */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Class Schedule
                </label>
                <input
                  type="text"
                  name="class_schedule"
                  value={formData.class_schedule}
                  onChange={handleInputChange}
                  placeholder="e.g., MWF 9:00-10:30 AM"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex gap-4 pt-4 border-t border-slate-200 mt-auto shrink-0">
              <button
                type="submit"
                className="px-6 py-3 bg-linear-to-r from-red-600 to-red-500 text-white rounded-lg font-semibold hover:shadow-lg transition"
              >
                {editingId ? 'Update Class' : 'Create Class'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-semibold transition"
              >
                Cancel
              </button>
            </div>
            </form>
          </div>
        </div>
      )}

      {/* Classes List */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <div className="flex justify-between items-center gap-4">
            <h2 className="text-2xl font-bold text-slate-800">All Classes ({filteredClasses.length})</h2>
            <input
              type="text"
              placeholder="Search classes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 w-full max-w-xs"
            />
          </div>
        </div>

        {filteredClasses.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-linear-to-r from-red-600 to-red-500">
                  <th className="px-6 py-4 text-center text-sm font-semibold text-white">Code</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-white">Subject</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-white">Teacher</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-white">Section</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-white">Schedule</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-white">Students</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredClasses.map((classItem, idx) => (
                  <tr
                    key={classItem.id}
                    className={`border-b border-slate-200 ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                    } hover:bg-slate-100 transition`}
                  >
                    <td className="px-6 py-4 text-center text-sm text-slate-600">
                      {classItem.subject_code}
                    </td>
                    <td className="px-6 py-4 text-center text-sm font-semibold text-slate-800 cursor-pointer hover:text-red-600" onClick={() => handleViewDetails(classItem)}>
                      {classItem.subject_name}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-slate-600">
                      {classItem.teacher_name}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-slate-600">
                      {classItem.section_name || '-'}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-slate-600">
                      {classItem.class_schedule || '-'}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-slate-600">
                      {classItem.student_count || '0'}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleViewDetails(classItem)}
                          className="px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition font-medium text-sm"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleEdit(classItem)}
                          className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition font-medium text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(classItem.id, classItem.subject_name)}
                          className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition font-medium text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">No Classes Yet</h3>
            <p className="text-slate-600">Click the "Add Class" button above to create your first class.</p>
          </div>
        )}
      </div>
    </div>
  );
}
