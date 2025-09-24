import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

// Import các component UI và icons
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, Trash2, Pencil, Plus, ChevronDown } from "lucide-react";

// Định nghĩa các kiểu dữ liệu (thay 'any' bằng kiểu cụ thể nếu có)
type ProjectPhaseDocument = any;
type ProjectTask = any;
type ProjectPhase = any;

// Định nghĩa các props mà component này cần
interface SortablePhaseCardProps {
    phase: ProjectPhase;
    expandedPhases: string[];
    onToggleTasks: (phaseId: string) => void;
    onAddTask: (phaseId: string) => void;
    onEditTask: (task: ProjectTask, phaseId: string) => void;
    onDeleteTask: (taskId: string, phaseId: string) => void;
    onEditPhase: (phase: ProjectPhase) => void;
    onDeletePhase: (phaseId: string) => void;
    onFileUpload: (phaseId: string, files: File[]) => void;
    onDeleteFile: (phaseId: string, docId: string) => void;
    onViewFile: (file: ProjectPhaseDocument) => void;
    getDownloadUrl: (url: string, name: string) => string;
}

export function SortablePhaseCard({
    phase,
    expandedPhases,
    onToggleTasks,
    onAddTask,
    onEditTask,
    onDeleteTask,
    onEditPhase,
    onDeletePhase,
    onFileUpload,
    onDeleteFile,
    onViewFile,
    getDownloadUrl,
}: SortablePhaseCardProps) {
    // State cục bộ để quản lý trạng thái đóng/mở của card
    const [isOpen, setIsOpen] = useState(false);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: phase.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 10 : "auto",
        opacity: isDragging ? 0.8 : 1,
    };

    // Giả định các hằng số này có sẵn hoặc được truyền vào
    const TASK_STATUS_LABELS: Record<string, string> = { default: "N/A" };
    const TASK_PRIORITY_LABELS: Record<string, string> = { default: "N/A" };

    return (
        <div ref={setNodeRef} style={style}>
            <Card className="border-l-4 border-l-primary overflow-hidden transition-shadow hover:shadow-md">
                {/* ================================================================== */}
                {/* PHẦN HEADER LUÔN HIỂN THỊ */}
                {/* ================================================================== */}
                <div
                    className="flex items-center justify-between p-4 cursor-pointer"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {/* Phần bên trái: Tay cầm kéo, Thứ tự, Tên */}
                    <div className="flex flex-1 items-center gap-2" {...attributes} {...listeners}>
                        <Badge variant="outline" className="whitespace-nowrap">
                            Giai đoạn {phase.order}
                        </Badge>
                        <h4 className="font-semibold text-base truncate" title={phase.name}>
                            {phase.name}
                        </h4>
                    </div>

                    {/* Phần bên phải: Các nút hành động và icon dropdown */}
                    <div className="flex items-center gap-1 ml-4">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            title="Chỉnh sửa giai đoạn"
                            onClick={(e) => { e.stopPropagation(); onEditPhase(phase); }}
                        >
                            <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            title="Xóa giai đoạn"
                            onClick={(e) => { e.stopPropagation(); onDeletePhase(phase.id); }}
                        >
                            <Trash2 className="w-4 h-4 text-red-500 hover:text-red-600" />
                        </Button>
                        <ChevronDown
                            className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        />
                    </div>
                </div>

                {/* ================================================================== */}
                {/* PHẦN NỘI DUNG CHI TIẾT (CHỈ HIỂN THỊ KHI MỞ) */}
                {/* ================================================================== */}
                {isOpen && (
                    <CardContent className="p-4 pt-0 border-t space-y-4">
                        {/* Mô tả & Cơ sở pháp lý */}
                        <div>
                            <p className="text-sm text-muted-foreground">
                                {phase.description || "Không có mô tả."}
                            </p>
                            {phase.legalBasis && (
                                <p className="text-xs text-blue-600 mt-2">
                                    <strong>Cơ sở pháp lý:</strong> {phase.legalBasis}
                                </p>
                            )}
                        </div>
                        
                        {/* Phần Tài liệu */}
                        <div className="space-y-2">
                            <Label className="text-sm font-medium">Tài liệu đính kèm</Label>
                            <Input
                                type="file"
                                multiple
                                accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg"
                                onChange={(e) => {
                                    const files = Array.from(e.target.files || []);
                                    if (files.length > 0) { onFileUpload(phase.id, files); }
                                }}
                            />
                            {phase.documentProjectPhase && phase.documentProjectPhase.length > 0 && (
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {phase.documentProjectPhase.map((doc) => (
                                        <div key={doc.id} className="inline-flex items-center gap-2">
                                            <a
                                                href={getDownloadUrl(doc.url, doc.name)}
                                                download={doc.name}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 px-3 py-1.5 border rounded-md hover:bg-muted transition-colors text-sm max-w-[200px]"
                                                title={doc.name}
                                            >
                                                <FileText className="w-4 h-4 text-primary" />
                                                <span className="truncate">{doc.name}</span>
                                            </a>
                                            <Button type="button" variant="outline" size="sm" onClick={() => onViewFile(doc)}>Xem</Button>
                                            <Button type="button" variant="ghost" size="icon" onClick={() => onDeleteFile(phase.id, doc.id)}>
                                                <Trash2 className="w-4 h-4 text-red-500" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Phần Công việc */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <button type="button" className="text-sm font-medium flex items-center gap-2" onClick={() => onToggleTasks(phase.id)}>
                                    <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-xs transition-transform ${expandedPhases.includes(phase.id) ? 'rotate-45' : ''}`}>
                                        <Plus className="w-3 h-3"/>
                                    </span>
                                    Công việc: {phase.tasks.length} nhiệm vụ
                                </button>
                                <Button type="button" variant="outline" size="sm" onClick={() => onAddTask(phase.id)}>
                                    <Plus className="w-4 h-4 mr-2" />
                                    Thêm Công Việc
                                </Button>
                            </div>
                            {expandedPhases.includes(phase.id) && (
                                <div className="mt-2 pl-6 space-y-2">
                                    {phase.tasks.map((task) => (
                                        <div key={task.id} className="p-3 rounded-md bg-muted/50 border relative">
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <h5 className="font-semibold">{task.name}</h5>
                                                    <p className="text-sm text-muted-foreground">{task.description}</p>
                                                    <p className="text-xs mt-1 text-blue-600">{task.legalBasis}</p>
                                                    <p className="text-xs mt-1">
                                                        Trạng thái: {TASK_STATUS_LABELS[task.status] || task.status}, Tiến độ: {task.progress}%
                                                    </p>
                                                </div>
                                                <div className="flex gap-1">
                                                    <Button type="button" variant="ghost" size="icon" onClick={() => onEditTask(task, phase.id)}>
                                                        <Pencil className="w-4 h-4" />
                                                    </Button>
                                                    <Button type="button" variant="ghost" size="icon" onClick={() => onDeleteTask(task.id, phase.id)}>
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </CardContent>
                )}
            </Card>
        </div>
    );
}