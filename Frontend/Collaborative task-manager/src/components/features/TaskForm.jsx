import { useState, useEffect } from 'react';
import Input from '../ui/Input.jsx';
import Textarea from '../ui/Textarea.jsx';
import Button from '../ui/Button.jsx';
import Alert from '../ui/Alert.jsx';

/**
 * TaskForm — shared form component for creating and editing tasks.
 * Handles validation, loading states, and form reset.
 */
function TaskForm({ onSubmit, initialData = null, submitLabel = 'Create Task', onSuccess }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [date, setDate] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const isEditing = !!initialData;

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.taskTitle || initialData.title || '');
      setBody(initialData.taskBody || initialData.body || '');
      setDate(initialData.taskDate ? initialData.taskDate.split('T')[0] : '');
    }
  }, [initialData]);

  function validate() {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (!body.trim()) newErrors.description = 'Description is required';
    if (!date) newErrors.date = 'Due date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setMessage('');
    setError('');

    try {
      await onSubmit({ title: title.trim(), body: body.trim(), date });
      setMessage(isEditing ? 'Task updated!' : 'Task created successfully!');
      if (!isEditing) {
        setTitle('');
        setBody('');
        setDate('');
        setErrors({});
      }
      onSuccess?.();
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Alert type="success" message={message} onDismiss={() => setMessage('')} />
      <Alert type="error" message={error} onDismiss={() => setError('')} />

      <Input
        label="Task Title"
        placeholder="e.g. Design UI Mockups"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={errors.title}
        required
      />

      <Textarea
        label="Description"
        placeholder="Describe the task details..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={4}
        maxLength={500}
        error={errors.description}
        required
      />

      <Input
        label="Due Date"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        error={errors.date}
        required
      />

      <Button type="submit" loading={loading} className="w-full" size="lg">
        {submitLabel}
      </Button>
    </form>
  );
}

export default TaskForm;
