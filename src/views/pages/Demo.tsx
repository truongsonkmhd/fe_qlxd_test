import { useState, CSSProperties } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// --- STYLING ---

const styles: { [key: string]: CSSProperties } = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: '50px',
    fontFamily: 'sans-serif',
  },
  sortableItem: {
    padding: '15px 20px',
    backgroundColor: '#ffffff',
    border: '1px solid #ccc',
    borderRadius: '8px',
    marginBottom: '10px',
    width: '300px',
    textAlign: 'center',
    cursor: 'grab',
    userSelect: 'none',
    touchAction: 'none',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    transition: 'box-shadow 0.2s ease-in-out',
  },
  draggingItem: {
    cursor: 'grabbing',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
  },
};

// --- SORTABLE ITEM COMPONENT ---

interface SortableItemProps {
  id: string;
}

function SortableItem({ id }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style: CSSProperties = {
    ...styles.sortableItem,
    transform: CSS.Transform.toString(transform),
    transition,
    // Thêm hiệu ứng khi đang kéo
    ...(isDragging ? styles.draggingItem : {}),
    // Đảm bảo mục đang kéo luôn hiển thị trên cùng
    zIndex: isDragging ? 1 : 'auto',
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      Mục {id}
    </div>
  );
}

// --- MAIN DEMO COMPONENT ---

export default function Demo() {
  const [items, setItems] = useState(['1', '2', '3', '4', '5']);

  // Sensor giúp kiểm soát tốt hơn hành vi kéo (vd: chỉ kéo khi giữ chuột một lúc)
  // Ở đây chúng ta dùng PointerSensor đơn giản
  const sensors = useSensors(
    useSensor(PointerSensor, {
      // Yêu cầu di chuyển chuột 10px trước khi kích hoạt kéo
      // để tránh việc kéo nhầm khi chỉ muốn click
      activationConstraint: {
        distance: 10,
      },
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    // Nếu không có vùng thả hoặc kéo về đúng vị trí cũ thì không làm gì
    if (over && active.id !== over.id) {
      setItems((currentItems) => {
        const oldIndex = currentItems.findIndex(item => item === active.id);
        const newIndex = currentItems.findIndex(item => item === over.id);
        
        // Sử dụng hàm tiện ích arrayMove để tạo mảng mới đã được sắp xếp
        return arrayMove(currentItems, oldIndex, newIndex);
      });
    }
  }

  return (
    <div style={styles.container}>
      <h1>Danh sách có thể sắp xếp</h1>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        {/* SortableContext cần danh sách các ID và một strategy */}
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          {items.map((id) => (
            <SortableItem key={id} id={id} />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
}