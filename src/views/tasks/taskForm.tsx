// import React, { useState, useEffect } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Textarea } from "@/components/ui/textarea"
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select"
// import { ProjectTask, Project, ProjectPhase, ProjectTaskPayLoadForAdd } from "@/types/project"
// import projectService from "@/services/ProjectService"

// interface TaskFormProps {
//   editingTask: Partial<ProjectTask> | null
//   onSubmit: (task: Partial<ProjectTask>) => void
//   onCancel: () => void
// }

// type TaskFormData = Partial<ProjectTaskPayLoadForAdd> & {
//   projectId?: string
//   phaseId?: string
// }

// export function TaskForm({ editingTask, onSubmit, onCancel }: TaskFormProps) {
//   const [taskData, setTaskData] = useState<TaskFormData>({
//     name: "",
//     description: "",
//     assignUser: "",
//     assignee: "",
//     taskStatus: "NOT_STARTED",
//     priority: "MEDIUM",
//     progress: 0,
//     legalBasis: "",
//     projectId: "",
//     phaseId: "",
//   })

//   const [projects, setProjects] = useState<Project[]>([])
//   const [phases, setPhases] = useState<ProjectPhase[]>([])

//   // Lấy toàn bộ projects khi mount
//   useEffect(() => {
//     projectService
//       .getAll()
//       .then((data) => setProjects(data))
//       .catch(() => setProjects([]))
//   }, [])

//   // Khi chọn projectId → lấy phases từ project đó
//   useEffect(() => {
//     if (taskData.projectId) {
//       const selectedProject = projects.find((p) => p.id === taskData.projectId)
//       setPhases(selectedProject?.phases || [])
//     } else {
//       setPhases([])
//       setTaskData((prev) => ({ ...prev, phaseId: "" }))
//     }
//   }, [taskData.projectId, projects])

//   // Khi sửa công việc
//   useEffect(() => {
//     if (editingTask) {
//       setTaskData(editingTask)
//     } else {
//       setTaskData({
//         name: "",
//         description: "",
//         assignUser: "",
//         assignee: "",
//         taskStatus: "NOT_STARTED",
//         priority: "MEDIUM",
//         progress: 0,
//         legalBasis: "",
//         projectId: "",
//         phaseId: "",
//       })
//     }
//   }, [editingTask])

//   const handleValueChange = (field: keyof TaskFormData, value: any) => {
//     setTaskData((prev) => ({ ...prev, [field]: value }))
//   }

//   const handleSubmit = () => {
//     onSubmit(taskData)
//   }

//   return (
//     <div className="space-y-4 py-4">
//       {/* Chọn dự án */}
//       <div className="space-y-2">
//         <Label htmlFor="taskProject">Dự Án *</Label>
//         <Select
//           value={taskData.projectId || ""}
//           onValueChange={(value) => handleValueChange("projectId", value)}
//         >
//           <SelectTrigger id="taskProject">
//             <SelectValue placeholder="Chọn dự án" />
//           </SelectTrigger>
//           <SelectContent>
//             {projects.map((p) => (
//               <SelectItem key={p.id} value={p.id}>
//                 {p.name}
//               </SelectItem>
//             ))}
//           </SelectContent>
//         </Select>
//       </div>

//       {/* Chọn giai đoạn */}
//       <div className="space-y-2">
//         <Label htmlFor="taskPhase">Giai Đoạn *</Label>
//         <Select
//           value={taskData.phaseId || ""}
//           onValueChange={(value) => handleValueChange("phaseId", value)}
//           disabled={!taskData.projectId}
//         >
//           <SelectTrigger id="taskPhase">
//             <SelectValue placeholder="Chọn giai đoạn" />
//           </SelectTrigger>
//           <SelectContent>
//             {phases.map((phase) => (
//               <SelectItem key={phase.id} value={phase.id}>
//                 {phase.name}
//               </SelectItem>
//             ))}
//           </SelectContent>
//         </Select>
//       </div>

//       {/* Tên công việc */}
//       <div className="space-y-2">
//         <Label htmlFor="taskName">Tên công việc *</Label>
//         <Input
//           id="taskName"
//           value={taskData.name || ""}
//           onChange={(e) => handleValueChange("name", e.target.value)}
//           placeholder="Nhập tên công việc"
//         />
//       </div>

//       {/* Mô tả */}
//       <div className="space-y-2">
//         <Label htmlFor="taskDesc">Mô tả</Label>
//         <Textarea
//           id="taskDesc"
//           value={taskData.description || ""}
//           onChange={(e) => handleValueChange("description", e.target.value)}
//           placeholder="Nhập mô tả công việc"
//         />
//       </div>

//       {/* Action buttons */}
//       <div className="flex justify-end gap-2 pt-4">
//         <Button type="button" variant="outline" onClick={onCancel}>
//           Hủy
//         </Button>
//         <Button type="button" onClick={handleSubmit} disabled={!taskData.name}>
//           {editingTask ? "Cập Nhật" : "Thêm Công Việc"}
//         </Button>
//       </div>
//     </div>
//   )
// }

import React, { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ProjectTask, Project, ProjectPhase, ProjectTaskPayLoadForAdd } from "@/types/project"
import projectService from "@/services/ProjectService"

interface TaskFormProps {
  editingTask: Partial<ProjectTask> | null
  onSubmit: (task: Partial<ProjectTask>) => void
  onCancel: () => void
}

type TaskFormData = Partial<ProjectTaskPayLoadForAdd> & {
  projectId?: string
  phaseId?: string
}

export function TaskForm({ editingTask, onSubmit, onCancel }: TaskFormProps) {
  const [taskData, setTaskData] = useState<TaskFormData>({
    name: "",
    description: "",
    assignUser: "",
    assignee: "",
    taskStatus: "NOT_STARTED",
    priority: "MEDIUM",
    progress: 0,
    legalBasis: "",
    projectId: "",
    phaseId: "",
  })

  const [projects, setProjects] = useState<Project[]>([])
  const [phases, setPhases] = useState<ProjectPhase[]>([])

  // Load toàn bộ project
  useEffect(() => {
    projectService
      .getAll()
      .then((data) => setProjects(data))
      .catch(() => setProjects([]))
  }, [])

  // Khi chọn project thì load phases
  useEffect(() => {
    if (taskData.projectId) {
      const selected = projects.find((p) => p.id === taskData.projectId)
      setPhases(selected?.phases || [])
    } else {
      setPhases([])
      setTaskData((prev) => ({ ...prev, phaseId: "" }))
    }
  }, [taskData.projectId, projects])

  // Khi sửa công việc
  useEffect(() => {
    if (editingTask) {
      setTaskData(editingTask)
    } else {
      setTaskData({
        name: "",
        description: "",
        assignUser: "",
        assignee: "",
        taskStatus: "NOT_STARTED",
        priority: "MEDIUM",
        progress: 0,
        legalBasis: "",
        projectId: "",
        phaseId: "",
      })
    }
  }, [editingTask])

  const handleValueChange = (field: keyof TaskFormData, value: any) => {
    setTaskData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    onSubmit(taskData)
  }

  return (
    <div className="space-y-4 py-4">
      {/* Dự án */}
      <div className="space-y-2">
        <Label>Dự Án *</Label>
        <Select
          value={taskData.projectId || ""}
          onValueChange={(value) => handleValueChange("projectId", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Chọn dự án" />
          </SelectTrigger>
          <SelectContent>
            {projects.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Giai đoạn */}
      <div className="space-y-2">
        <Label>Giai Đoạn *</Label>
        <Select
          value={taskData.phaseId || ""}
          onValueChange={(value) => handleValueChange("phaseId", value)}
          disabled={!taskData.projectId}
        >
          <SelectTrigger>
            <SelectValue placeholder="Chọn giai đoạn" />
          </SelectTrigger>
          <SelectContent>
            {phases.map((phase) => (
              <SelectItem key={phase.id} value={phase.id}>
                {phase.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Tên công việc */}
      <div className="space-y-2">
        <Label>Tên Công Việc *</Label>
        <Input
          value={taskData.name || ""}
          onChange={(e) => handleValueChange("name", e.target.value)}
          placeholder="Nhập tên công việc"
        />
      </div>

      {/* Người thực hiện */}
      <div className="space-y-2">
        <Label>
          Người thực hiện *
          <span className="block text-xs text-red-500">
            (Chỉ admin mới chọn được, nhân viên sẽ tự động gán tên)
          </span>
        </Label>
        <Select
          value={taskData.assignUser || ""}
          onValueChange={(value) =>
            setTaskData((prev) => ({ ...prev, assignUser: value, assignee: value }))
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Chọn người thực hiện" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="user_test_01">Phạm Trường Sơn</SelectItem>
            <SelectItem value="user_test_02">Nguyễn Văn A</SelectItem>
            <SelectItem value="user_test_03">Trần Thị B</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Mô tả */}
      <div className="space-y-2">
        <Label>Mô Tả</Label>
        <Textarea
          value={taskData.description || ""}
          onChange={(e) => handleValueChange("description", e.target.value)}
          placeholder="Nhập mô tả chi tiết công việc"
        />
      </div>

      {/* Trạng thái + Ưu tiên */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Trạng Thái</Label>
          <Select
            value={taskData.taskStatus}
            onValueChange={(value) => handleValueChange("taskStatus", value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="NOT_STARTED">Chưa Bắt Đầu</SelectItem>
              <SelectItem value="IN_PROGRESS">Đang Thực Hiện</SelectItem>
              <SelectItem value="COMPLETED">Hoàn Thành</SelectItem>
              <SelectItem value="BLOCKED">Tạm Dừng</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Ưu Tiên</Label>
          <Select
            value={taskData.priority}
            onValueChange={(value) => handleValueChange("priority", value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="LOW">Thấp</SelectItem>
              <SelectItem value="MEDIUM">Trung Bình</SelectItem>
              <SelectItem value="HIGH">Cao</SelectItem>
              <SelectItem value="CRITICAL">Rất Cao</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Tiến độ */}
      <div className="space-y-2">
        <Label>Tiến Độ (%)</Label>
        <Input
          type="number"
          min="0"
          max="100"
          value={taskData.progress || 0}
          onChange={(e) => handleValueChange("progress", parseInt(e.target.value) || 0)}
        />
      </div>

      {/* Cơ sở pháp lý */}
      <div className="space-y-2">
        <Label>Cơ Sở Pháp Lý</Label>
        <Input
          value={taskData.legalBasis || ""}
          onChange={(e) => handleValueChange("legalBasis", e.target.value)}
          placeholder="Nhập cơ sở pháp lý (nếu có)"
        />
      </div>

      {/* Action buttons */}
      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Hủy
        </Button>
        <Button type="button" onClick={handleSubmit} disabled={!taskData.name}>
          {editingTask ? "Cập Nhật" : "Thêm Công Việc"}
        </Button>
      </div>
    </div>
  )
}

