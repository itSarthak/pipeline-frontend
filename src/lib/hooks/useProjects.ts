import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import apiClient from '@/src/lib/api/axios'

enum Status {
  Upcoming = "UPCOMING",
  Backlog = "BACKLOG",
  InProgress = "IN_PROGRESS",
  Done  = "DONE"
}

interface Project {
  id: string,
  workspaceId: string
  name: string,
  description: string
  deadline: Date,
  status: Status,
  isDeleted: boolean
}

export function useProjects(workspaceId: string) {
  return useQuery({
    queryKey: ['projects', workspaceId],
    queryFn: async () => {
      const { data } = await apiClient.get<Project[]>(`/workspaces/${workspaceId}/projects`)
      return data
    },
    enabled: !!workspaceId,
  })
}

export function useCreateProject() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (project: Omit<Project, 'id'>) => {
      const { data } = await apiClient.post('/projects', project)
      return data
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['projects', variables.workspaceId] })
    },
  })
}