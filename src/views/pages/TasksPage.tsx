// import { useState } from "react"
// import { Card, CardContent, CardHeader } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Badge } from "@/components/ui/badge"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Search, Filter, MoreHorizontal, Flag, Clock, CheckCircle, Plus } from "lucide-react"
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"

// // THAY ĐỔI 1: Import các kiểu dữ liệu và component cần thiết
// import { ProjectTask } from "@/types/project";
// import { TaskDialog } from "../tasks/TaskDialog"

// // THAY ĐỔI 2: Chuyển đổi dữ liệu mock sang kiểu ProjectTask
// const initialTasks: ProjectTask[] = [
//   { id: "1", name: "Phê duyệt chủ trương đầu tư", description: "Hoàn thành thiết kế chi tiết cho tầng trệt của tòa nhà văn phòng", taskStatus: "IN_PROGRESS", priority: "HIGH", progress: 50, assignee: "Nguyễn Thị Minh", endDate: "2024-08-15" },
//   { id: "2", name: "Khảo sát địa chất", description: "Thực hiện khảo sát địa chất để đánh giá độ ổn định nền móng", taskStatus: "NOT_STARTED", priority: "HIGH", progress: 0, assignee: "Trần Văn Hòa", endDate: "2024-08-20" },
//   { id: "3", name: "Lập Dự án đầu tư (Báo cáo nghiên cứu khả thi)", description: "Hoàn thành việc lắp đặt các tấm pin năng lượng mặt trời trên mái nhà", taskStatus: "IN_PROGRESS", priority: "MEDIUM", progress: 70, assignee: "Lê Thị Lan", endDate: "2024-08-25" },
//   { id: "4", name: "Thiết kế cơ sở", description: "Thực hiện kiểm tra định kỳ về an toàn lao động tại công trường", taskStatus: "COMPLETED", priority: "MEDIUM", progress: 100, assignee: "Phạm Minh Tuấn", endDate: "2024-08-10" },
//   { id: "5", name: "Quản lý chất lượng & an toàn lao động", description: "Thực hiện nghiệm thu chất lượng móng trước khi tiếp tục xây dựng phần thân", taskStatus: "BLOCKED", priority: "HIGH", progress: 90, assignee: "Võ Thị Hương", endDate: "2024-08-18" },
//   { id: "6", name: "Kiểm soát tiến độ & chi phí", description: "Tổng hợp và báo cáo tiến độ thực hiện các công việc trong tuần", taskStatus: "NOT_STARTED", priority: "LOW", progress: 0, assignee: "Đặng Văn Khoa", endDate: "2024-08-12" },
//   { id: "7", name: "Lập hồ sơ hoàn công", description: "Tổng hợp và báo cáo tiến độ thực hiện các công việc trong tuần", taskStatus: "NOT_STARTED", priority: "LOW", progress: 0, assignee: "Đặng Văn Khoa", endDate: "2024-08-12" }
// ]

// // THAY ĐỔI 3: Cập nhật các config để khớp với ProjectTask
// const statusConfig = {
//   NOT_STARTED: { label: "Chưa Bắt Đầu", className: "bg-muted text-muted-foreground", icon: Clock },
//   IN_PROGRESS: { label: "Đang Thực Hiện", className: "bg-status-active text-white", icon: Clock },
//   BLOCKED: { label: "Tạm Dừng", className: "bg-status-planning text-white", icon: CheckCircle },
//   COMPLETED: { label: "Hoàn Thành", className: "bg-status-completed text-white", icon: CheckCircle },
// }

// const priorityConfig = {
//   HIGH: { label: "Cao", className: "bg-destructive text-destructive-foreground" },
//   MEDIUM: { label: "Trung Bình", className: "bg-warning text-warning-foreground" },
//   LOW: { label: "Thấp", className: "bg-muted text-muted-foreground" },
//   CRITICAL: { label: "Rất Cao", className: "bg-destructive text-destructive-foreground animate-pulse" }
// }

// // ---- Component con đã được cập nhật ----
// function TaskCard({ task, onEdit, onAskDelete }: { task: ProjectTask; onEdit: (t: ProjectTask) => void; onAskDelete: (t: ProjectTask) => void }) {
//   const status = statusConfig[task.taskStatus];
//   const priority = priorityConfig[task.priority];
//   const isCompleted = task.taskStatus === 'COMPLETED';
//   const isOverdue = task.endDate && new Date(task.endDate) < new Date() && !isCompleted;

//   return (
//     <Card className="hover:shadow-construction transition-shadow">
//       <CardHeader className="pb-3">
//         <div className="flex items-start gap-3">
//           <Checkbox checked={isCompleted} className="mt-1" />
//           <div className="flex-1 min-w-0">
//             <div className="flex items-start justify-between gap-2">
//               <div className={`text-sm sm:text-base font-semibold line-clamp-2 break-words ${isCompleted ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
//                 {task.name}
//               </div>
//               <DropdownMenu>
//                 <DropdownMenuTrigger asChild>
//                   <Button aria-label="Mở menu" variant="ghost" size="icon" className="h-8 w-8">
//                     <MoreHorizontal className="w-4 h-4" />
//                   </Button>
//                 </DropdownMenuTrigger>
//                 <DropdownMenuContent align="end" className="w-44">
//                   <DropdownMenuItem>Xem Chi Tiết</DropdownMenuItem>
//                   <DropdownMenuItem onClick={() => onEdit(task)}>Chỉnh Sửa</DropdownMenuItem>
//                   <DropdownMenuItem onClick={() => onAskDelete(task)} className="text-destructive">Xóa</DropdownMenuItem>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             </div>

//             <p className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-3 sm:line-clamp-2 break-words">{task.description}</p>

//             <div className="flex flex-wrap items-center gap-2 mt-2">
//               <Badge className={`text-[10px] sm:text-xs ${status.className}`} variant="secondary">{status.label}</Badge>
//               <Badge className={`text-[10px] sm:text-xs ${priority.className}`} variant="secondary">
//                 <Flag className="w-3 h-3 mr-1 hidden sm:inline" />{priority.label}
//               </Badge>
//               {isOverdue && <Badge className="text-[10px] sm:text-xs" variant="destructive">Quá Hạn</Badge>}
//             </div>
//           </div>
//         </div>
//       </CardHeader>

//       <CardContent className="pt-0">
//         <div className="mb-3">
//           <div className="flex items-center justify-between text-[11px] sm:text-xs mb-1">
//             <span className="text-muted-foreground">Tiến độ</span>
//             <span className="font-medium">{task.progress}%</span>
//           </div>
//           <div className="w-full h-2 rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${task.progress}%` }} /></div>
//         </div>

//         <div className="space-y-2 text-xs sm:text-sm">
//           <div className="flex items-center justify-between gap-2">
//             <span className="text-muted-foreground">Người thực hiện:</span>
//             <span className="text-foreground truncate max-w-[60%] sm:max-w-none">{task.assignee || 'Chưa gán'}</span>
//           </div>
//           <div className="flex items-center justify-between gap-2">
//             <span className="text-muted-foreground">Hạn chót:</span>
//             <span className={`font-medium ${isOverdue ? 'text-destructive' : 'text-foreground'}`}>{task.endDate ? new Date(task.endDate).toLocaleDateString('vi-VN') : 'N/A'}</span>
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   )
// }

// export default function TasksPage() {
//   // THAY ĐỔI 4: Cập nhật state để sử dụng ProjectTask
//   const [tasks, setTasks] = useState<ProjectTask[]>(initialTasks)
//   const [searchTerm, setSearchTerm] = useState("")
//   const [statusFilter, setStatusFilter] = useState<string>("all")
//   const [priorityFilter, setPriorityFilter] = useState<string>("all")
//   const [activeTab, setActiveTab] = useState("all")

//   // State cho dialog
//   const [isDialogOpen, setIsDialogOpen] = useState(false)
//   const [editingTask, setEditingTask] = useState<ProjectTask | null>(null)
  
//   // State cho xóa
//   const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
//   const [taskToDelete, setTaskToDelete] = useState<ProjectTask | null>(null)

//   // THAY ĐỔI 5: Cập nhật hàm xử lý submit từ dialog
//   const handleSubmitTask = (taskData: Partial<ProjectTask>) => {
//     if (editingTask) {
//       // Logic cập nhật
//       setTasks(prev => prev.map(t => t.id === editingTask.id ? { ...t, ...taskData } as ProjectTask : t));
//     } else {
//       // Logic thêm mới
//       const newTask: ProjectTask = {
//         id: String(Date.now()),
//         name: taskData.name || "Công việc không tên",
//         description: taskData.description || "",
//         taskStatus: taskData.taskStatus || "NOT_STARTED",
//         priority: taskData.priority || "MEDIUM",
//         progress: taskData.progress || 0,
//         assignee: taskData.assignee,
//         endDate: taskData.endDate,
//         legalBasis: taskData.legalBasis,
//       };
//       setTasks(prev => [newTask, ...prev]);
//     }
//     setIsDialogOpen(false); // Đóng dialog
//   };
  
//   const openEditDialog = (task: ProjectTask) => {
//     setEditingTask(task);
//     setIsDialogOpen(true);
//   };
  
//   const openAddDialog = () => {
//     setEditingTask(null);
//     setIsDialogOpen(true);
//   };
  
//   const resetDialog = () => {
//     setEditingTask(null);
//   }

//   const onAskDelete = (t: ProjectTask) => { setTaskToDelete(t); setDeleteDialogOpen(true) }
//   const confirmDelete = () => { if (taskToDelete) setTasks(prev => prev.filter(t => t.id !== taskToDelete.id)); setTaskToDelete(null); setDeleteDialogOpen(false) }

//   const filteredTasks = tasks.filter((task) => {
//     const isCompleted = task.taskStatus === 'COMPLETED';
//     const matchesSearch = task.name.toLowerCase().includes(searchTerm.toLowerCase()) || task.description.toLowerCase().includes(searchTerm.toLowerCase()) || (task.assignee || '').toLowerCase().includes(searchTerm.toLowerCase())
//     const matchesStatus = statusFilter === "all" || task.taskStatus === statusFilter
//     const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter

//     let matchesTab = true
//     if (activeTab === "overdue") {
//       matchesTab = task.endDate && new Date(task.endDate) < new Date() && !isCompleted
//     }

//     return matchesSearch && matchesStatus && matchesPriority && matchesTab
//   })

//   // Cập nhật stats
//   const taskStats = {
//     total: tasks.length,
//     todo: tasks.filter((t) => t.taskStatus === "NOT_STARTED").length,
//     inProgress: tasks.filter((t) => t.taskStatus === "IN_PROGRESS").length,
//     completed: tasks.filter((t) => t.taskStatus === "COMPLETED").length,
//     overdue: tasks.filter((t) => t.endDate && new Date(t.endDate) < new Date() && t.taskStatus !== 'COMPLETED').length,
//   }

//   return (
//     <div className="space-y-6 px-3 sm:px-0">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//         <div>
//           <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Công Việc</h1>
//           <p className="text-sm sm:text-base text-muted-foreground mt-1">Quản lý và theo dõi tất cả các công việc trong dự án</p>
//         </div>
//         <div className="self-start sm:self-auto">
//           <Button variant="construction" onClick={openAddDialog}>
//             <Plus className="w-4 h-4 mr-2" />
//             Thêm công việc
//           </Button>
//         </div>
//       </div>

//       {/* Stats */}
//       {/* ... (Phần Stats giữ nguyên, nó sẽ tự cập nhật) ... */}
//       <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
//         <Card><CardContent className="p-3 sm:p-4"><div className="flex items-center gap-3"><div className="bg-primary/10 p-2 rounded-lg"><CheckCircle className="w-5 h-5 text-primary" /></div><div><p className="text-xs sm:text-sm text-muted-foreground">Tổng Công Việc</p><p className="text-xl sm:text-2xl font-bold">{taskStats.total}</p></div></div></CardContent></Card>
//         <Card><CardContent className="p-3 sm:p-4"><div className="flex items-center gap-3"><div className="bg-muted p-2 rounded-lg"><Clock className="w-5 h-5 text-muted-foreground" /></div><div><p className="text-xs sm:text-sm text-muted-foreground">Cần Làm</p><p className="text-xl sm:text-2xl font-bold">{taskStats.todo}</p></div></div></CardContent></Card>
//         <Card><CardContent className="p-3 sm:p-4"><div className="flex items-center gap-3"><div className="bg-status-active/10 p-2 rounded-lg"><Clock className="w-5 h-5 text-status-active" /></div><div><p className="text-xs sm:text-sm text-muted-foreground">Đang Thực Hiện</p><p className="text-xl sm:text-2xl font-bold">{taskStats.inProgress}</p></div></div></CardContent></Card>
//         <Card><CardContent className="p-3 sm:p-4"><div className="flex items-center gap-3"><div className="bg-status-completed/10 p-2 rounded-lg"><CheckCircle className="w-5 h-5 text-status-completed" /></div><div><p className="text-xs sm:text-sm text-muted-foreground">Hoàn Thành</p><p className="text-xl sm:text-2xl font-bold">{taskStats.completed}</p></div></div></CardContent></Card>
//         <Card><CardContent className="p-3 sm:p-4"><div className="flex items-center gap-3"><div className="bg-destructive/10 p-2 rounded-lg"><Clock className="w-5 h-5 text-destructive" /></div><div><p className="text-xs sm:text-sm text-muted-foreground">Quá Hạn</p><p className="text-xl sm:text-2xl font-bold">{taskStats.overdue}</p></div></div></CardContent></Card>
//       </div>

//       {/* Filters (Cập nhật giá trị Select) */}
//       <Card>
//         <CardContent className="p-3 sm:p-4">
//           <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
//             <div className="flex-1 min-w-0">
//               <div className="relative">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
//                 <Input placeholder="Tìm kiếm công việc, mô tả hoặc người thực hiện..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-9" />
//               </div>
//             </div>
//             <div className="flex gap-2">
//               <Select value={statusFilter} onValueChange={setStatusFilter}>
//                 <SelectTrigger className="w-[9.5rem] sm:w-40"><SelectValue placeholder="Trạng thái" /></SelectTrigger>
//                 <SelectContent align="end">
//                   <SelectItem value="all">Tất cả trạng thái</SelectItem>
//                   <SelectItem value="NOT_STARTED">Chưa Bắt Đầu</SelectItem>
//                   <SelectItem value="IN_PROGRESS">Đang Thực Hiện</SelectItem>
//                   <SelectItem value="BLOCKED">Tạm Dừng</SelectItem>
//                   <SelectItem value="COMPLETED">Hoàn Thành</SelectItem>
//                 </SelectContent>
//               </Select>
//               <Select value={priorityFilter} onValueChange={setPriorityFilter}>
//                 <SelectTrigger className="w-[9.5rem] sm:w-40"><SelectValue placeholder="Độ ưu tiên" /></SelectTrigger>
//                 <SelectContent align="end">
//                   <SelectItem value="all">Tất cả mức độ</SelectItem>
//                   <SelectItem value="HIGH">Cao</SelectItem>
//                   <SelectItem value="MEDIUM">Trung Bình</SelectItem>
//                   <SelectItem value="LOW">Thấp</SelectItem>
//                 </SelectContent>
//               </Select>
//               <Button variant="outline" size="icon" aria-label="Bộ lọc nâng cao"><Filter className="w-4 h-4" /></Button>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Tabs */}
//       <Tabs value={activeTab} onValueChange={setActiveTab}>
//         <TabsList className="w-full overflow-x-auto no-scrollbar"><div className="flex gap-2 whitespace-nowrap"><TabsTrigger value="all">Tất Cả</TabsTrigger><TabsTrigger value="my-tasks">Công Việc Của Tôi</TabsTrigger><TabsTrigger value="overdue">Quá Hạn</TabsTrigger></div></TabsList>
//         <TabsContent value={activeTab} className="mt-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
//             {filteredTasks.map((task) => (
//               <TaskCard key={task.id} task={task} onEdit={openEditDialog} onAskDelete={onAskDelete} />
//             ))}
//           </div>
//           {filteredTasks.length === 0 && (<div className="text-center py-12"><p className="text-muted-foreground">Không tìm thấy công việc nào.</p></div>)}
//         </TabsContent>
//       </Tabs>

//       {/* THAY ĐỔI 6: Tích hợp TaskDialog của bạn */}
//       <TaskDialog
//         open={isDialogOpen}
//         onOpenChange={setIsDialogOpen}
//         editingTask={editingTask}
//         onSubmit={handleSubmitTask}
//         onReset={resetDialog}
//       />

//       {/* Xác nhận Xóa */}
//       <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Xóa công việc?</AlertDialogTitle>
//             <AlertDialogDescription>Hành động này sẽ xóa vĩnh viễn công việc{taskToDelete ? ` “${taskToDelete.name}”` : ""}. Bạn không thể hoàn tác.</AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Hủy</AlertDialogCancel>
//             <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90" onClick={confirmDelete}>Xóa</AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </div>
//   )
// }


import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { MoreHorizontal, Flag, Clock, CheckCircle, Plus, Search, Filter } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

import { ProjectTask } from "@/types/project"
import projectTaskService from "@/services/projectTaskService"
import { toast } from "sonner"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { TaskForm } from "../tasks/taskForm"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Config
const statusConfig = {
  NOT_STARTED: { label: "Chưa Bắt Đầu", className: "bg-muted text-muted-foreground", icon: Clock },
  IN_PROGRESS: { label: "Đang Thực Hiện", className: "bg-status-active text-white", icon: Clock },
  BLOCKED: { label: "Tạm Dừng", className: "bg-status-planning text-white", icon: CheckCircle },
  COMPLETED: { label: "Hoàn Thành", className: "bg-status-completed text-white", icon: CheckCircle },
}

const priorityConfig = {
  HIGH: { label: "Cao", className: "bg-destructive text-destructive-foreground" },
  MEDIUM: { label: "Trung Bình", className: "bg-warning text-warning-foreground" },
  LOW: { label: "Thấp", className: "bg-muted text-muted-foreground" },
  CRITICAL: { label: "Rất Cao", className: "bg-destructive text-destructive-foreground animate-pulse" },
}

// ---- Component con ----
function TaskCard({
  task,
  onEdit,
  onAskDelete,
}: {
  task: ProjectTask
  onEdit: (t: ProjectTask) => void
  onAskDelete: (t: ProjectTask) => void
}) {
  const status =
    statusConfig[task.taskStatus as keyof typeof statusConfig] ?? {
      label: task.taskStatus,
      className: "bg-muted text-muted-foreground",
    }
  const priority =
    priorityConfig[task.priority as keyof typeof priorityConfig] ?? {
      label: task.priority,
      className: "bg-muted text-muted-foreground",
    }

  const isCompleted = task.taskStatus === "COMPLETED"
  const isOverdue = task.endDate && new Date(task.endDate) < new Date() && !isCompleted

  return (
    <Card className="hover:shadow-construction transition-shadow">
      <CardContent className="pt-4">
        <div className="flex items-start gap-3">
          <Checkbox checked={isCompleted} className="mt-1" />
          <div className="flex-1 min-w-0">
            {/* Header: Tên + Menu */}
            <div className="flex items-start justify-between gap-2">
              <div
                className={`text-sm sm:text-base font-semibold line-clamp-2 ${
                  isCompleted ? "line-through text-muted-foreground" : "text-foreground"
                }`}
              >
                {task.name}
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button aria-label="Mở menu" variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuItem onClick={() => onEdit(task)}>Chỉnh Sửa</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onAskDelete(task)} className="text-destructive">
                    Xóa
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Mô tả */}
            <p className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-2">
              {task.description}
            </p>

            {/* Badge */}
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <Badge className={`text-[10px] sm:text-xs ${status.className}`} variant="secondary">
                {status.label}
              </Badge>
              <Badge className={`text-[10px] sm:text-xs ${priority.className}`} variant="secondary">
                <Flag className="w-3 h-3 mr-1 hidden sm:inline" />
                {priority.label}
              </Badge>
              {isOverdue && (
                <Badge className="text-[10px] sm:text-xs" variant="destructive">
                  Quá Hạn
                </Badge>
              )}
            </div>

            {/* Tiến độ */}
            <div className="mt-3">
              <div className="flex items-center justify-between text-[11px] sm:text-xs mb-1">
                <span className="text-muted-foreground">Tiến độ</span>
                <span className="font-medium">{task.progress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${task.progress || 0}%` }}
                />
              </div>
            </div>

            {/* Người thực hiện + Hạn chót */}
            <div className="mt-3 space-y-1 text-xs sm:text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Người thực hiện:</span>
                <span className="font-medium">{task.assignee || "Chưa gán"}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Hạn chót:</span>
                <span
                  className={`font-medium ${isOverdue ? "text-destructive" : "text-foreground"}`}
                >
                  {task.endDate
                    ? new Date(task.endDate).toLocaleDateString("vi-VN")
                    : "Chưa đặt"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}


export default function TasksPage() {
  const [tasks, setTasks] = useState<ProjectTask[]>([])
  const [loading, setLoading] = useState(true)

  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [activeTab, setActiveTab] = useState("all")

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<ProjectTask | null>(null)

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [taskToDelete, setTaskToDelete] = useState<ProjectTask | null>(null)

  // Gọi API lấy danh sách task
  useEffect(() => {
    setLoading(true)
    projectTaskService
      .getAll()
      .then((data) => {
        setTasks(data)
      })
      .catch(() => toast.error("Không thể tải danh sách công việc"))
      .finally(() => setLoading(false))
  }, [])

  const handleSubmitTask = async (taskData: Partial<ProjectTask>) => {
    try {
      if (editingTask) {
        const updated = await projectTaskService.update(editingTask.id, taskData)
        setTasks((prev) => prev.map((t) => (t.id === editingTask.id ? updated : t)))
        toast.success("Cập nhật công việc thành công")
      } else {
        const created = await projectTaskService.create(taskData as ProjectTask)
        setTasks((prev) => [created, ...prev])
        toast.success("Tạo công việc mới thành công")
      }
    } catch {
      toast.error("Lỗi khi lưu công việc")
    } finally {
      setIsDialogOpen(false)
      setEditingTask(null)
    }
  }

  const onAskDelete = (t: ProjectTask) => {
    setTaskToDelete(t)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = async () => {
    if (!taskToDelete) return
    try {
      await projectTaskService.delete(taskToDelete.id)
      setTasks((prev) => prev.filter((t) => t.id !== taskToDelete.id))
      toast.success("Xóa công việc thành công")
    } catch {
      toast.error("Không thể xóa công việc")
    } finally {
      setTaskToDelete(null)
      setDeleteDialogOpen(false)
    }
  }

  // Filtered list
  const filteredTasks = tasks.filter((task) => {
    const isCompleted = task.taskStatus === "COMPLETED"
    const matchesSearch =
      task.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (task.assignee || "").toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || task.taskStatus === statusFilter
    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter

    let matchesTab = true
    if (activeTab === "overdue") {
      matchesTab = task.endDate && new Date(task.endDate) < new Date() && !isCompleted
    }

    return matchesSearch && matchesStatus && matchesPriority && matchesTab
  })

  // Stats
  const taskStats = {
    total: tasks.length,
    todo: tasks.filter((t) => t.taskStatus === "NOT_STARTED").length,
    inProgress: tasks.filter((t) => t.taskStatus === "IN_PROGRESS").length,
    completed: tasks.filter((t) => t.taskStatus === "COMPLETED").length,
    overdue: tasks.filter(
      (t) => t.endDate && new Date(t.endDate) < new Date() && t.taskStatus !== "COMPLETED"
    ).length,
  }

  return (
    <div className="space-y-6 px-3 sm:px-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Công Việc</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            Quản lý và theo dõi tất cả các công việc trong dự án
          </p>
        </div>
        <div className="self-start sm:self-auto">
          <Button
            variant="construction"
            onClick={() => {
              setEditingTask(null) // reset form
              setIsDialogOpen(true)
            }}
          >
            <Plus className="w-4 h-4 mr-2" />
            Thêm công việc
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-lg">
                <CheckCircle className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground">Tổng Công Việc</p>
                <p className="text-xl sm:text-2xl font-bold">{taskStats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center gap-3">
              <div className="bg-muted p-2 rounded-lg">
                <Clock className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground">Cần Làm</p>
                <p className="text-xl sm:text-2xl font-bold">{taskStats.todo}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center gap-3">
              <div className="bg-status-active/10 p-2 rounded-lg">
                <Clock className="w-5 h-5 text-status-active" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground">Đang Thực Hiện</p>
                <p className="text-xl sm:text-2xl font-bold">{taskStats.inProgress}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center gap-3">
              <div className="bg-status-completed/10 p-2 rounded-lg">
                <CheckCircle className="w-5 h-5 text-status-completed" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground">Hoàn Thành</p>
                <p className="text-xl sm:text-2xl font-bold">{taskStats.completed}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center gap-3">
              <div className="bg-destructive/10 p-2 rounded-lg">
                <Clock className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-muted-foreground">Quá Hạn</p>
                <p className="text-xl sm:text-2xl font-bold">{taskStats.overdue}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <div className="flex-1 min-w-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Tìm kiếm công việc, mô tả hoặc người thực hiện..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[9.5rem] sm:w-40">
                  <SelectValue placeholder="Trạng thái" />
                </SelectTrigger>
                <SelectContent align="end">
                  <SelectItem value="all">Tất cả trạng thái</SelectItem>
                  <SelectItem value="NOT_STARTED">Chưa Bắt Đầu</SelectItem>
                  <SelectItem value="IN_PROGRESS">Đang Thực Hiện</SelectItem>
                  <SelectItem value="BLOCKED">Tạm Dừng</SelectItem>
                  <SelectItem value="COMPLETED">Hoàn Thành</SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-[9.5rem] sm:w-40">
                  <SelectValue placeholder="Độ ưu tiên" />
                </SelectTrigger>
                <SelectContent align="end">
                  <SelectItem value="all">Tất cả mức độ</SelectItem>
                  <SelectItem value="HIGH">Cao</SelectItem>
                  <SelectItem value="MEDIUM">Trung Bình</SelectItem>
                  <SelectItem value="LOW">Thấp</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" aria-label="Bộ lọc nâng cao">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full overflow-x-auto no-scrollbar">
          <div className="flex gap-2 whitespace-nowrap">
            <TabsTrigger value="all">Tất Cả</TabsTrigger>
            <TabsTrigger value="my-tasks">Công Việc Của Tôi</TabsTrigger>
            <TabsTrigger value="overdue">Quá Hạn</TabsTrigger>
          </div>
        </TabsList>
        <TabsContent value={activeTab} className="mt-6">
          {loading ? (
            <p>Đang tải...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={(t) => {
                    setEditingTask(t)
                    setIsDialogOpen(true)
                  }}
                  onAskDelete={onAskDelete}
                />
              ))}
            </div>
          )}
          {filteredTasks.length === 0 && !loading && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Không tìm thấy công việc nào.</p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Dialog thêm/sửa công việc */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{editingTask ? "Sửa Công Việc" : "Thêm Công Việc"}</DialogTitle>
          </DialogHeader>

          <TaskForm
            editingTask={editingTask}
            onSubmit={handleSubmitTask}
            onCancel={() => {
              setIsDialogOpen(false)
              setEditingTask(null)
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Dialog xác nhận xóa */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xóa công việc?</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc muốn xóa công việc "{taskToDelete?.name}" không? Hành động này
              không thể hoàn tác.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-white">
              Xóa
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
