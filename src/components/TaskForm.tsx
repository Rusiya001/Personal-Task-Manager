import { useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent } from "react";
import type { TaskInput } from "../types/Tasks";

interface TaskFormProps {
  initialValues: TaskInput;
  submitLabel: string;
  onSubmit: (task: TaskInput) => void | Promise<void>;
}

interface FormErrors {
  title: string;
  description: string;
  dueDate: string;
}

interface TouchedFields {
  title: boolean;
  description: boolean;
  dueDate: boolean;
  priority: boolean;
  status: boolean;
}

function TaskForm({
  initialValues,
  submitLabel,
  onSubmit,
}: TaskFormProps) {
  const [task, setTask] = useState<TaskInput>(initialValues);

  const [touched, setTouched] = useState<TouchedFields>({
  title: false,
  description: false,
  dueDate: false,
  priority: false,
  status: false,
});

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  function validateTask(values: TaskInput): FormErrors {
  const errors: FormErrors = {
    title: "",
    description: "",
    dueDate: "",
  };

  const title = values.title.trim();

  if (title === "") {
    errors.title = "Enter a task title.";
  } else if (title.length < 3) {
    errors.title = "The title must contain at least 3 characters.";
  }

  if (values.description.length > 500) {
    errors.description = "The description must not exceed 500 characters.";
  }

  if (values.dueDate === "") {
    errors.dueDate = "Choose a due date.";
  } else {
    const date = new Date(values.dueDate);
    const time = date.getTime();

    if (Number.isNaN(time)) {
      errors.dueDate = "Choose a valid date.";
    } else {
      const checkedDate = date.toISOString().slice(0, 10);

      if (checkedDate !== values.dueDate) {
        errors.dueDate = "Choose a valid date.";
      }
    }
  }

  return errors;
}

  const errors = validateTask(task);
  const valid =
  errors.title === "" &&
  errors.description === "" &&
  errors.dueDate === "";

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;

    setTask((currentTask) => ({
      ...currentTask,
      [name]: value,
    }));

    setSaveError("");
  }

  function handleBlur(
    event: FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const name = event.target.name;

    setTouched((currentTouched) => ({
      ...currentTouched,
      [name]: true,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setTouched({
      title: true,
      description: true,
      dueDate: true,
      priority: true,
      status: true,
    });

    if (!valid || saving) {
      return;
    }

    setSaving(true);
    setSaveError("");

    try {
      const taskToSave: TaskInput = {
        title: task.title.trim(),
        description: task.description.trim(),
        dueDate: task.dueDate,
        priority: task.priority,
        status: task.status,
        };

    await onSubmit(taskToSave);
    } catch {
      setSaveError("We could not save your task. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      className="task-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={saving}
    >
      <p>Fields marked * are required.</p>

      <fieldset disabled={saving}>
        <legend className="visually-hidden">Task information</legend>

        <div className="form-field">
          <label htmlFor="task-title">Title *</label>

          <input
            id="task-title"
            name="title"
            type="text"
            value={task.title}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-invalid={Boolean(touched.title && errors.title)}
            aria-describedby={
              touched.title && errors.title ? "title-error" : undefined
            }
          />

          {touched.title && errors.title && (
            <p id="title-error" className="field-error">
              {errors.title}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="task-description">Description</label>

          <textarea
            id="task-description"
            name="description"
            rows={4}
            value={task.description}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(
              touched.description && errors.description
            )}
            aria-describedby={
              touched.description && errors.description
                ? "description-hint description-error"
                : "description-hint"
            }
          />

          <p id="description-hint">Maximum 500 characters.</p>

          {touched.description && errors.description && (
            <p id="description-error" className="field-error">
              {errors.description}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="task-date">Due date *</label>

          <input
            id="task-date"
            name="dueDate"
            type="date"
            value={task.dueDate}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            aria-invalid={Boolean(touched.dueDate && errors.dueDate)}
            aria-describedby={
              touched.dueDate && errors.dueDate
                ? "date-error"
                : undefined
            }
          />

          {touched.dueDate && errors.dueDate && (
            <p id="date-error" className="field-error">
              {errors.dueDate}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="task-priority">Priority</label>

          <select
            id="task-priority"
            name="priority"
            value={task.priority}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="task-status">Status</label>

          <select
            id="task-status"
            name="status"
            value={task.status}
            onChange={handleChange}
          >
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </fieldset>

      {saveError && (
        <p className="field-error" role="alert">
          {saveError}
        </p>
      )}

      {!valid && (
        <p>Complete the required fields and correct any errors to save.</p>
      )}

      <button
        type="submit"
        className="button"
        disabled={!valid || saving}
      >
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export default TaskForm;