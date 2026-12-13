import { useMutation, useQuery, useQueryClient } from "@tanstack/solid-query";
import { createFileRoute, Link } from "@tanstack/solid-router";
import { createMemo, createSignal, For, Show } from "solid-js";
import { toast } from "solid-sonner";
import { z } from "zod";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api, type Project } from "@/lib/api";

export const Route = createFileRoute("/demo")({
  component: Demo,
});

const projectSchema = z.object({
  name: z.string().min(1, "项目名称不能为空"),
  description: z.string().optional().default(""),
});

type ProjectFormData = z.infer<typeof projectSchema>;

type UpdateProjectPatch = {
  name?: string;
  description?: string | null;
  status?: "active" | "completed";
};

const EMPTY_PROJECTS: Project[] = [];

const statusLabel = (status: string) => (status === "completed" ? "已完成" : "进行中");
const statusVariant = (status: string): "secondary" | "default" =>
  status === "completed" ? "secondary" : "default";

function ProjectActions(props: { project: Project }) {
  const [editing, setEditing] = createSignal(false);
  const [editName, setEditName] = createSignal(props.project.name);
  const queryClient = useQueryClient();

  const updateMutation = useMutation(() => ({
    mutationFn: async (patch: UpdateProjectPatch) => {
      await api<Project>(`/api/projects/${props.project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ["projects"] });
      setEditing(false);
      toast.success("更新成功");
    },
    onError: (err: unknown) => toast.error(`更新失败：${err}`),
  }));

  const deleteMutation = useMutation(() => ({
    mutationFn: async () => {
      await api<unknown>(`/api/projects/${props.project.id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("删除成功");
    },
    onError: (err: unknown) => toast.error(`删除失败：${err}`),
  }));

  const toggleStatus = () => {
    const next: "active" | "completed" = props.project.status === "active" ? "completed" : "active";
    void updateMutation.mutate({ status: next });
  };

  const saveName = () => {
    const trimmed = editName().trim();
    if (trimmed === "") {
      toast.error("名称不能为空");
      return;
    }
    void updateMutation.mutate({ name: trimmed });
  };

  return (
    <div class="flex flex-wrap items-center gap-2">
      <Show
        when={editing()}
        fallback={
          <Button
            size="xs"
            variant="outline"
            onClick={() => {
              setEditName(props.project.name);
              setEditing(true);
            }}
          >
            编辑名称
          </Button>
        }
      >
        <div class="flex items-center gap-2">
          <Input
            value={editName()}
            onInput={(e) => setEditName(e.currentTarget.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveName();
              if (e.key === "Escape") setEditing(false);
            }}
            class="h-7 min-w-[140px] text-xs"
          />
          <Button size="xs" onClick={saveName} disabled={updateMutation.isPending}>
            保存
          </Button>
          <Button size="xs" variant="outline" onClick={() => setEditing(false)}>
            取消
          </Button>
        </div>
      </Show>
      <Button
        size="xs"
        variant="outline"
        onClick={toggleStatus}
        disabled={updateMutation.isPending}
      >
        {props.project.status === "active" ? "标记完成" : "标记活跃"}
      </Button>
      <Button
        size="xs"
        variant="destructive"
        disabled={deleteMutation.isPending}
        onClick={() => {
          if (window.confirm(`确定删除项目“${props.project.name}”吗？`)) {
            void deleteMutation.mutate();
          }
        }}
      >
        删除
      </Button>
    </div>
  );
}

function Demo() {
  const [name, setName] = createSignal("");
  const [description, setDescription] = createSignal("");
  const [nameError, setNameError] = createSignal<string | null>(null);
  const queryClient = useQueryClient();

  const healthQuery = useQuery(() => ({
    queryKey: ["health"],
    queryFn: async () => api<{ status: string; database: string }>("/api/health"),
    retry: 1,
  }));

  const projectsQuery = useQuery(() => ({
    queryKey: ["projects"],
    queryFn: async () => api<Project[]>("/api/projects"),
  }));

  const createMutation = useMutation(() => ({
    mutationFn: async (data: ProjectFormData) => {
      await api<Project>("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          description: data.description || undefined,
        }),
      });
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ["projects"] });
      setName("");
      setDescription("");
      toast.success("创建成功");
    },
    onError: (err: unknown) => toast.error(`创建失败：${err}`),
  }));

  const projects = createMemo<Project[]>(() => projectsQuery.data ?? EMPTY_PROJECTS);

  const databaseConnected = () => healthQuery.data?.database === "connected";
  const healthPending = () => healthQuery.isPending;
  const healthMessage = () =>
    healthPending()
      ? "检查中…"
      : databaseConnected()
        ? "后端连接正常 · 数据库已连接"
        : "后端未连接";
  const isLoading = () => healthQuery.isPending || projectsQuery.isPending;

  const handleCreate = (event: SubmitEvent) => {
    event.preventDefault();
    const result = projectSchema.safeParse({ name: name(), description: description() });
    if (!result.success) {
      const issue = result.error.issues.find((item) => item.path[0] === "name");
      setNameError(issue?.message ?? "输入无效");
      return;
    }
    setNameError(null);
    void createMutation.mutate(result.data);
  };

  return (
    <div class="mx-auto max-w-5xl px-6 py-8">
      <div class="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div class="flex items-center gap-2">
          <span class="text-muted-foreground text-xs font-medium">后端状态</span>
          <Badge
            variant={
              databaseConnected() ? "secondary" : healthQuery.isError ? "destructive" : "secondary"
            }
          >
            {healthMessage()}
          </Badge>
          <Show when={healthQuery.error}>
            {(error) => <span class="text-destructive text-xs">{error().message}</span>}
          </Show>
        </div>
        <Link to="/" class={buttonVariants({ variant: "outline" })}>
          ← 返回首页
        </Link>
      </div>

      <div class="grid gap-4">
        <Card class="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle>新建项目</CardTitle>
            <CardDescription>项目名称不能为空，创建后列表会自动刷新</CardDescription>
          </CardHeader>
          <CardContent class="py-4">
            <form onSubmit={handleCreate} class="grid grid-cols-1 gap-4">
              <div class="grid grid-cols-1 gap-2">
                <Label for="project-name">项目名称</Label>
                <Input
                  id="project-name"
                  value={name()}
                  onInput={(e) => setName(e.currentTarget.value)}
                />
                <Show when={nameError()}>
                  {(message) => <span class="text-destructive text-xs">{message()}</span>}
                </Show>
              </div>
              <div class="grid grid-cols-1 gap-2">
                <Label for="project-description">描述</Label>
                <Input
                  id="project-description"
                  value={description()}
                  onInput={(e) => setDescription(e.currentTarget.value)}
                />
              </div>
              <CardFooter class="px-0 pt-0">
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending ? "创建中…" : "创建项目"}
                </Button>
              </CardFooter>
            </form>
          </CardContent>
        </Card>

        <Card class="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle>项目列表</CardTitle>
            <CardDescription>共 {projects().length} 条，可切换状态、编辑名称或删除</CardDescription>
          </CardHeader>
          <CardContent>
            <Show
              when={!isLoading()}
              fallback={<div class="flex h-32 items-center justify-center">加载中…</div>}
            >
              <Show
                when={projects().length > 0}
                fallback={
                  <p class="text-muted-foreground py-4 text-center text-xs">
                    暂无项目，请使用上方表单创建
                  </p>
                }
              >
                <div class="overflow-auto">
                  <table class="w-full text-sm">
                    <thead>
                      <tr class="border-b">
                        <th class="text-muted-foreground px-3 pb-3 text-left text-xs font-medium">
                          ID
                        </th>
                        <th class="text-muted-foreground px-3 pb-3 text-left text-xs font-medium">
                          项目名称
                        </th>
                        <th class="text-muted-foreground px-3 pb-3 text-left text-xs font-medium">
                          描述
                        </th>
                        <th class="text-muted-foreground px-3 pb-3 text-left text-xs font-medium">
                          状态
                        </th>
                        <th class="text-muted-foreground px-3 pb-3 text-left text-xs font-medium">
                          创建时间
                        </th>
                        <th class="text-muted-foreground px-3 pb-3 text-left text-xs font-medium">
                          操作
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <For each={projects()}>
                        {(project) => (
                          <tr class="border-b last:border-b-0">
                            <td class="text-muted-foreground p-3 align-middle font-mono text-xs">
                              {project.id.slice(0, 8)}…
                            </td>
                            <td class="p-3 align-middle font-medium">{project.name}</td>
                            <td class="text-muted-foreground p-3 align-middle text-xs">
                              {project.description || "—"}
                            </td>
                            <td class="p-3 align-middle">
                              <Badge variant={statusVariant(project.status)}>
                                {statusLabel(project.status)}
                              </Badge>
                            </td>
                            <td class="text-muted-foreground p-3 align-middle text-xs">
                              {new Date(project.created_at).toLocaleString()}
                            </td>
                            <td class="p-3 align-middle">
                              <ProjectActions project={project} />
                            </td>
                          </tr>
                        )}
                      </For>
                    </tbody>
                  </table>
                </div>
              </Show>
            </Show>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
