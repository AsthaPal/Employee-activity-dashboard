import { useState } from "react";
import { Avatar } from "../ui/Avatar";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { useDashboardStore } from "../../store/useDashboardStore";
import { CheckCircle2, Circle, Clock, Trash2, Plus } from "lucide-react";
import { cn } from "../../utils/cn";

export function TasksList() {
  const { tasks, teamMembers, updateTaskStatus, addTask, removeTask } =
    useDashboardStore();
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskAssignee, setNewTaskAssignee] = useState(
    teamMembers[0]?.id || "",
  );
  const [newTaskDueDays, setNewTaskDueDays] = useState("1");

  const getAssignee = (id) => teamMembers.find((m) => m.id === id);

  const toggleTask = (id, currentStatus) => {
    updateTaskStatus(id, currentStatus === "done" ? "todo" : "done");
  };

  const getDaysRemainingInfo = (dueDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays < 0)
      return {
        text: `Overdue by ${Math.abs(diffDays)} days`,
        color: "text-red-500 font-semibold",
      };
    if (diffDays === 0)
      return { text: "Due today", color: "text-orange-500 font-semibold" };
    if (diffDays === 1) return { text: "Due tomorrow", color: "text-blue-500" };
    return { text: `Due in ${diffDays} days`, color: "text-muted-foreground" };
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const date = new Date();
    date.setDate(date.getDate() + parseInt(newTaskDueDays));
    addTask({
      title: newTaskTitle,
      status: "todo",
      assigneeId: newTaskAssignee,
      dueDate: date.toISOString().split("T")[0],
    });
    setNewTaskTitle("");
    setIsAdding(false);
  };

  // Filter tasks to show only within 7 day window (optional if requested, but better to show all recent or sort by date)
  const sortedTasks = [...tasks].sort(
    (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
  );

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle>Team Tasks</CardTitle>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsAdding(!isAdding)}
        >
          <Plus className="w-4 h-4 mr-1" /> Add Task
        </Button>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto">
        {isAdding && (
          <form
            onSubmit={handleAddTask}
            className="mb-6 p-4 rounded-lg border bg-secondary/30 space-y-3"
          >
            <h4 className="text-sm font-semibold">Create New Task</h4>
            <input
              type="text"
              placeholder="Task Title"
              className="w-full text-sm rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              required
            />

            <div className="flex gap-2">
              <select
                className="flex-1 text-sm rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                value={newTaskAssignee}
                onChange={(e) => setNewTaskAssignee(e.target.value)}
              >
                {teamMembers.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
              <select
                className="flex-1 text-sm rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                value={newTaskDueDays}
                onChange={(e) => setNewTaskDueDays(e.target.value)}
              >
                <option value="0">Due Today</option>
                <option value="1">Due Tomorrow</option>
                <option value="3">Due in 3 days</option>
                <option value="7">Due in 7 days</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setIsAdding(false)}
              >
                Cancel
              </Button>
              <Button type="submit" size="sm">
                Save Task
              </Button>
            </div>
          </form>
        )}

        <div className="space-y-4">
          {sortedTasks.map((task) => {
            const assignee = getAssignee(task.assigneeId);
            const isDone = task.status === "done";
            const dueInfo = getDaysRemainingInfo(task.dueDate);
            return (
              <div
                key={task.id}
                className={cn(
                  "group flex items-start space-x-3 rounded-lg border p-3 transition-colors hover:bg-secondary/50",
                  isDone && "bg-secondary/30 opacity-70",
                )}
              >
                <button
                  onClick={() => toggleTask(task.id, task.status)}
                  className="mt-0.5"
                >
                  {isDone ? (
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground" />
                  )}
                </button>
                <div className="flex-1 space-y-1">
                  <p
                    className={cn(
                      "text-sm font-medium leading-none",
                      isDone && "line-through text-muted-foreground",
                    )}
                  >
                    {task.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs mt-2">
                    <span className={cn("flex items-center", dueInfo.color)}>
                      <Clock className="mr-1 h-3 w-3" />
                      {dueInfo.text}
                    </span>
                    {assignee && (
                      <span className="flex items-center text-muted-foreground">
                        <Avatar
                          src={assignee.avatar}
                          className="h-4 w-4 mr-1"
                        />
                        {assignee.name}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge
                    variant={
                      task.status === "done"
                        ? "success"
                        : task.status === "in-progress"
                          ? "default"
                          : "secondary"
                    }
                  >
                    {task.status.replace("-", " ")}
                  </Badge>
                  <button
                    onClick={() => removeTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-red-500 transition-opacity"
                    title="Delete Task"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
          {sortedTasks.length === 0 && (
            <div className="text-center py-8 text-muted-foreground text-sm">
              No tasks found.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
