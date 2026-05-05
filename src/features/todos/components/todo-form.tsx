import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/forms/form-field";
import { Input } from "@/components/ui/input";
import { todoSchema, type TodoFormValues } from "@/features/todos/validation/todo-schema";

interface TodoFormProps {
  onSubmit: (values: TodoFormValues) => Promise<unknown> | unknown;
}

export function TodoForm({ onSubmit }: TodoFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TodoFormValues>({
    resolver: zodResolver(todoSchema),
    defaultValues: { title: "", dueDate: "", priority: "medium" },
  });

  return (
    <form
      style={{
        display: "grid",
        gap: 10,
        gridTemplateColumns: "1.6fr 1fr 1fr auto",
        marginBottom: "1rem",
      }}
      onSubmit={handleSubmit(async (values) => {
        await onSubmit(values);
        reset();
      })}
    >
      <Input placeholder="Add a new task..." error={errors.title?.message} {...register("title")} />
      <FormField label="Due date">
        <Input type="date" {...register("dueDate")} />
      </FormField>
      <FormField label="Priority">
        <select
          {...register("priority")}
          style={{ border: "1px solid #cbd5e1", borderRadius: 10, padding: "0.65rem 0.75rem" }}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </FormField>
      <Button type="submit">Add</Button>
    </form>
  );
}
