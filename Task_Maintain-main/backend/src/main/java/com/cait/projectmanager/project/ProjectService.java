package com.cait.projectmanager.project;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional
public class ProjectService {

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    public List<ProjectResponse> getAllProjects() {
        return projectRepository.findAllByOrderByDueDateAsc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public ProjectResponse getProject(Long id) {
        return toResponse(findProject(id));
    }

    public ProjectResponse createProject(ProjectRequest request) {
        Project project = new Project();
        applyRequest(project, request);
        return toResponse(projectRepository.save(project));
    }

    public ProjectResponse updateProject(Long id, ProjectRequest request) {
        Project project = findProject(id);
        applyRequest(project, request);
        return toResponse(projectRepository.save(project));
    }

    public void deleteProject(Long id) {
        Project project = findProject(id);
        projectRepository.delete(project);
    }

    private Project findProject(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));
    }

    private void applyRequest(Project project, ProjectRequest request) {
        project.setTitle(request.title().trim());
        project.setOwnerName(request.ownerName().trim());
        project.setDescription(request.description() == null ? "" : request.description().trim());
        project.setStatus(request.status());
        project.setPriority(request.priority());
        project.setDueDate(request.dueDate());
    }

    private ProjectResponse toResponse(Project project) {
        return new ProjectResponse(
                project.getId(),
                project.getTitle(),
                project.getOwnerName(),
                project.getDescription(),
                project.getStatus(),
                project.getPriority(),
                project.getDueDate()
        );
    }
}
