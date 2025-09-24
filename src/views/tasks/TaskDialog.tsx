import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProjectTask } from "@/types/project";

// Định nghĩa props cho component
interface TaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingTask: Partial<ProjectTask> | null;
  onSubmit: (task: Partial<ProjectTask>) => void;
  onReset: () => void;
}

type TaskFormData = Partial<ProjectTask>;

export function TaskDialog({
  open,
  onOpenChange,
  editingTask,
  onSubmit,
  onReset,
}: TaskDialogProps) {
  // State nội bộ để quản lý dữ liệu form
  const [taskData, setTaskData] = useState<TaskFormData>({
    name: "",
    description: "",
    assignUser: "",
    assignee: "",
    taskStatus: "NOT_STARTED",
    priority: "MEDIUM",
    progress: 0,
    legalBasis: "",
  });

  // Effect để cập nhật form khi `editingTask` thay đổi
  useEffect(() => {
    if (editingTask) {
      setTaskData(editingTask);
    } else {
      // Reset về trạng thái mặc định nếu không có task nào đang được sửa
      setTaskData({
        name: "",
        description: "",
        assignUser: "",
        assignee: "",
        taskStatus: "NOT_STARTED",
        priority: "MEDIUM",
        progress: 0,
        legalBasis: "",
      });
    }
  }, [editingTask, open]); // Thêm `open` để đảm bảo reset khi dialog mở lại

  const handleValueChange = (field: keyof TaskFormData, value: any) => {
    setTaskData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAssigneeChange = (value: string) => {
    setTaskData((prev) => ({
      ...prev,
      assignUser: value,
      assignee: value, // Gán cả `assignee` nếu logic của bạn yêu cầu
    }));
  };

  const handleSubmit = () => {
    onSubmit(taskData);
    // Việc đóng dialog và reset form sẽ được quản lý bởi component cha
  };

  const handleClose = () => {
    onOpenChange(false);
    onReset(); // Gọi hàm reset từ props
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            {editingTask ? "Sửa Công Việc" : "Thêm Công Việc"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="taskName">Tên Công Việc *</Label>
            <Input
              id="taskName"
              value={taskData.name || ""}
              onChange={(e) => handleValueChange("name", e.target.value)}
              placeholder="Nhập tên công việc"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="taskAssignee">
              Người thực hiện *
            </Label>
            <Select
              value={taskData.assignUser || ""}
              onValueChange={handleAssigneeChange}
            >
              <SelectTrigger id="taskAssignee">
                <SelectValue placeholder="Chọn người thực hiện" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="user_test_01">Phạm Trường Sơn</SelectItem>
                <SelectItem value="user_test_02">Phạm Văn Dương</SelectItem>
                <SelectItem value="user_test_03">Phạm Văn Trung</SelectItem>
                <SelectItem value="user_test_04">Nguyễn Văn D</SelectItem>
                <SelectItem value="user_test_05">Trần Thị A</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="taskDescription">Mô Tả</Label>
            <Textarea
              id="taskDescription"
              value={taskData.description || ""}
              onChange={(e) =>
                handleValueChange("description", e.target.value)
              }
              placeholder="Mô tả chi tiết về công việc"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="taskStatus">Trạng Thái</Label>
              <Select
                value={taskData.taskStatus}
                onValueChange={(value) => handleValueChange("taskStatus", value)}
              >
                <SelectTrigger id="taskStatus">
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
              <Label htmlFor="taskPriority">Ưu Tiên</Label>
              <Select
                value={taskData.priority}
                onValueChange={(value) => handleValueChange("priority", value)}
              >
                <SelectTrigger id="taskPriority">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="LOW">Thấp</SelectItem>
                  <SelectItem value="MEDIUM">Trung Bình</SelectItem>
                  <SelectItem value="HIGH">Cao</SelectItem>
                  {/* Bạn có thể muốn thêm giá trị CRITICAL nếu cần */}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="taskProgress">Tiến Độ (%)</Label>
            <Input
              id="taskProgress"
              type="number"
              min="0"
              max="100"
              value={taskData.progress || 0}
              onChange={(e) =>
                handleValueChange("progress", parseInt(e.target.value) || 0)
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="taskLegalBasis">Cơ Sở Pháp Lý</Label>
            <Input
              id="taskLegalBasis"
              value={taskData.legalBasis || ""}
              onChange={(e) =>
                handleValueChange("legalBasis", e.target.value)
              }
              placeholder="Nhập cơ sở pháp lý (nếu có)"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={handleClose}>
            Hủy
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={!taskData.name}
          >
            {editingTask ? "Cập Nhật" : "Thêm Công Việc"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}