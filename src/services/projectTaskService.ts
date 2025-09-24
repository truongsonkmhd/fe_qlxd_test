
import apiService from '@/apis/apiService';
import { PageResponse, Project, ProjectPayload, ProjectTask } from '@/types/project';


const PROJECT_TASK_ENDPOINT = '/project-tasks/getAll';
const PROJECT_TASK_ENDPOINT_UPDATE = '/project-tasks/update';
const PROJECT_TASK_ENDPOINT_CREATE = '/project-tasks/add';
const PROJECT_TASK_ENDPOINT_DELETE = '/project-tasks/delete';
const PROJECT_TASK_ENDPOINT_SEARCH = '/project-tasks/search/normal';
const projectTaskService = {
  /**
   * Lấy danh sách tất cả các công việc.
   */
  getAll: (): Promise<ProjectTask[]> => {
    return apiService.get<ProjectTask[]>(PROJECT_TASK_ENDPOINT);
  },

  /**
   * Lấy chi tiết một công việc bằng ID.
   */
  getById: (id: string): Promise<ProjectTask> => {
    return apiService.get<ProjectTask>(`${PROJECT_TASK_ENDPOINT}/${id}`);
  },

  /**
   * Tạo một công việc mới.
   * @param payload Dữ liệu của công việc mới
   */
  create: (payload: ProjectTask): Promise<ProjectTask> => {
    return apiService.post<ProjectTask>(PROJECT_TASK_ENDPOINT_CREATE, payload);
  },

  /**
   * Cập nhật một công việc đã có.
   * @param id ID của công việc cần cập nhật
   * @param payload Dữ liệu cần cập nhật
   */
  update: (id: string, payload: Partial<ProjectTask>): Promise<ProjectTask> => {
    return apiService.put<ProjectTask>(`${PROJECT_TASK_ENDPOINT_UPDATE}/${id}`, payload);
  },

  /**
   * Xóa một công việc.
   * @param id ID của công việc cần xóa
   */
  delete: (id: string): Promise<void> => {
    return apiService.delete<void>(`${PROJECT_TASK_ENDPOINT_DELETE}/${id}`);
  },

    /**
     * Tìm kiếm công việc theo từ khóa, tìm kiếm thông thường.
     *
     */
searchNormal: (
  keyword: string,
  page = 0,
  size = 10,
  sort = ""
): Promise<PageResponse<ProjectTask>> => {
  const params = new URLSearchParams({
    keyword,
    page: String(page),
    size: String(size),
  });
  if (sort) params.append("sort", sort);

  return apiService.get<PageResponse<ProjectTask>>(
    `${PROJECT_TASK_ENDPOINT_SEARCH}?${params.toString()}`
  );
  }

};

    

export default projectTaskService;