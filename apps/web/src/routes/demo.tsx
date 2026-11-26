"use client";

import { useForm } from "@tanstack/react-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

const statusLabel = (status: string) => (status === "completed" ? "已完成" : "进行中");
const statusVariant = (status: string) => (status === "completed" ? "secondary" : "default");

const columnHelper = createColumnHelper<Project>();

const COLUMNS = [
  columnHelper.accessor("id", {
    header: "ID",
    cell: (info) => (
      <span className="text-muted-foreground font-mono text-xs">
        {info.getValue().toString().slice(0, 8)}…
      </span>
    ),
  }),
  columnHelper.accessor("name", {
    header: "项目名称",
    cell: (info) => <span className="font-medium">{info.getValue()}</span>,
  }),
  columnHelper.accessor("description", {
    header: "描述",
    cell: (info) => (
      <span className="text-muted-foreground text-xs">{info.getValue() || "—"}</span>
    ),
  }),
  columnHelper.accessor("status", {
    header: "状态",
    cell: (info) => (
      <Badge variant={statusVariant(info.getValue())}>{statusLabel(info.getValue())}</Badge>
    ),
  }),
  columnHelper.accessor("created_at", {
    header: "创建时间",
    cell: (info) => (
      <span className="text-muted-foreground text-xs">
        {new Date(info.getValue()).toLocaleString()}
      </span>
    ),
  }),
  columnHelper.display({
    id: "actions",
    header: "操作",
    cell: (info) => <ProjectActions project={info.row.original} />,
  }),
];

function ProjectActions({ project }: { project: Project }) {
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(project.name);
  const queryClient = useQueryClient();

  const updateMutation = useMutation({
    mutationFn: async (patch: UpdateProjectPatch) => {
      await api<Project>(`/api/projects/${project.id}`, {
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
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      await api<unknown>(`/api/projects/${project.id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("删除成功");
    },
    onError: (err: unknown) => toast.error(`删除失败：${err}`),
  });

  const toggleStatus = () => {
    const next: "active" | "completed" = project.status === "active" ? "completed" : "active";
    updateMutation.mutate({ status: next });
  };

  const saveName = () => {
    if (editName.trim() === "") {
      toast.error("名称不能为空");
      return;
    }
    updateMutation.mutate({ name: editName.trim() });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {!editing ? (
        <Button
          size="xs"
          variant="outline"
          onClick={() => {
            setEditName(project.name);
            setEditing(true);
          }}
        >
          编辑名称
        </Button>
      ) : (
        <div className="flex items-center gap-2">
          <Input
            value={editName}
            onChange={(e) => setEditName(e.currentTarget.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveName();
              if (e.key === "Escape") setEditing(false);
            }}
            className="h-7 min-w-[140px] text-xs"
          />
          <Button size="xs" onClick={saveName} disabled={updateMutation.isPending}>
            保存
          </Button>
          <Button size="xs" variant="outline" onClick={() => setEditing(false)}>
            取消
          </Button>
        </div>
      )}
      <Button
        size="xs"
        variant="outline"
        onClick={toggleStatus}
        disabled={updateMutation.isPending}
      >
        {project.status === "active" ? "标记完成" : "标记活跃"}
      </Button>
      <Button
        size="xs"
        variant="destructive"
        disabled={deleteMutation.isPending}
        onClick={() => {
          if (window.confirm(`确定删除项目“${project.name}”吗？`)) {
            deleteMutation.mutate();
          }
        }}
      >
        删除
      </Button>
    </div>
  );
}

function Demo() {
  "use no memo";

  const [mounted, setMounted] = useState(false);
  const [, forceRender] = useState(0);
  const queryClient = useQueryClient();

  useEffect(() => {
    setMounted(true);
  }, []);

  const healthQuery = useQuery({
    queryKey: ["health"],
    queryFn: async () => api<{ status: string; database: string }>("/api/health"),
    enabled: mounted,
    retry: 1,
  });

  const projectsQuery = useQuery({
    queryKey: ["projects"],
    queryFn: async () => api<Project[]>("/api/projects"),
    enabled: mounted,
  });

  const createMutation = useMutation({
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
      toast.success("创建成功");
    },
    onError: (err: unknown) => toast.error(`创建失败：${err}`),
  });

  const form = useForm({
    defaultValues: { name: "", description: "" },
    validators: {
      onSubmit: ({ value, formApi }) => {
        const result = projectSchema.safeParse(value);
        if (!result.success) {
          const errorMap: Record<string, unknown[]> = {};
          for (const issue of result.error.issues) {
            const key = issue.path.join(".");
            if (!errorMap[key]) {
              errorMap[key] = [];
            }
            errorMap[key] = [...(errorMap[key] ?? []), { message: issue.message }];
          }
          formApi.setErrorMap(errorMap);
          return;
        }
        formApi.setErrorMap({});
      },
    },
    onSubmit: async ({ value, formApi }) => {
      try {
        await createMutation.mutateAsync(value);
        formApi.reset();
      } catch {
        // 错误提示已在 createMutation.onError 中处理
      }
    },
  });

  useEffect(() => {
    const sub = form.store.subscribe(() => forceRender((n) => n + 1));
    return () => sub.unsubscribe();
  }, [form]);

  const isLoading = !mounted || healthQuery.isLoading || projectsQuery.isLoading;
  const health = healthQuery.data;
  const projects: Project[] = projectsQuery.data ?? [];
  const databaseConnected = health?.database === "connected";
  const healthMessage = databaseConnected
    ? "后端连接正常 · 数据库已连接"
    : (healthQuery.error?.message ?? health?.status ?? "检查中…");

  const nameFieldError = (form.getFieldMeta("name")?.errors?.[0] as { message: string } | undefined)
    ?.message;

  const table = useReactTable<Project>({
    columns: COLUMNS,
    data: projects,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground text-xs font-medium">后端状态</span>
          <Badge variant={databaseConnected ? "secondary" : "destructive"}>{healthMessage}</Badge>
          {healthQuery.error && (
            <span className="text-destructive text-xs">{healthQuery.error.message}</span>
          )}
        </div>
        <Link to="/">
          <Button variant="outline">← 返回首页</Button>
        </Link>
      </div>

      <div className="grid gap-4">
        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle>新建项目</CardTitle>
            <CardDescription>项目名称不能为空，创建后列表会自动刷新</CardDescription>
          </CardHeader>
          <CardContent className="py-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                void form.handleSubmit();
              }}
              className="grid grid-cols-1 gap-4"
            >
              <div className="grid grid-cols-1 gap-2">
                <Label htmlFor="project-name">项目名称</Label>
                <Input
                  id="project-name"
                  value={form.getFieldValue("name") ?? ""}
                  onChange={(e) => form.setFieldValue("name", e.currentTarget.value)}
                />
                {nameFieldError && (
                  <span className="text-destructive text-xs">{nameFieldError}</span>
                )}
              </div>
              <div className="grid grid-cols-1 gap-2">
                <Label htmlFor="project-description">描述</Label>
                <Input
                  id="project-description"
                  value={form.getFieldValue("description") ?? ""}
                  onChange={(e) => form.setFieldValue("description", e.currentTarget.value)}
                />
              </div>
              <CardFooter className="px-0 pt-0">
                <Button type="submit" disabled={createMutation.isPending}>
                  {createMutation.isPending ? "创建中…" : "创建项目"}
                </Button>
              </CardFooter>
            </form>
          </CardContent>
        </Card>

        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle>项目列表</CardTitle>
            <CardDescription>共 {projects.length} 条，可切换状态、编辑名称或删除</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex h-32 items-center justify-center">加载中…</div>
            ) : projects.length === 0 ? (
              <p className="text-muted-foreground py-4 text-center text-xs">
                暂无项目，请使用上方表单创建
              </p>
            ) : (
              <div className="overflow-auto">
                <table className="w-full text-sm">
                  <thead>
                    {table.getHeaderGroups().map((headerGroup) => (
                      <tr key={headerGroup.id} className="border-b">
                        {headerGroup.headers.map((header) => (
                          <th
                            key={header.id}
                            className="text-muted-foreground px-3 pb-3 text-left text-xs font-medium"
                          >
                            {header.isPlaceholder
                              ? null
                              : flexRender(
                                  header.column.columnDef.header,
                                  header.getContext(),
                                )}
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>
                  <tbody>
                    {table.getRowModel().rows.map((row) => (
                      <tr key={row.id} className="border-b last:border-b-0">
                        {row.getVisibleCells().map((cell) => (
                          <td key={cell.id} className="p-3 align-middle">
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}