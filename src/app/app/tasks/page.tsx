import { requireWorkspace } from "@/lib/session";
import { addTask, toggleTask } from "../actions";

export default async function Tasks({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const { supabase } = await requireWorkspace();
  const { data: tasks } = await supabase.from("tasks").select("*").order("done").order("due", { nullsFirst: false }).limit(200);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-semibold">Tasks</h1>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <form action={addTask} className="panel flex flex-wrap gap-3"><input name="title" required className="field flex-1" placeholder="Follow up with…" aria-label="Task" /><input type="date" name="due" className="field !w-44" aria-label="Due date" /><button className="btn btn-sm btn-dark">Add</button></form>
      <div className="panel">
        {tasks?.length ? tasks.map((t) => (
          <form key={t.id} action={toggleTask.bind(null, t.id, !t.done)} className="flex items-center gap-3 border-b border-black/5 py-3 text-sm">
            <button aria-label={t.done ? "Reopen task" : "Complete task"} className="text-lg text-sea">{t.done ? "☑" : "☐"}</button>
            <span className={`flex-1 ${t.done ? "text-black/40 line-through" : ""}`}>{t.title}</span><span className="text-black/45">{t.due}</span>
          </form>
        )) : <p className="text-sm text-black/50">No tasks yet.</p>}
      </div>
    </div>
  );
}
