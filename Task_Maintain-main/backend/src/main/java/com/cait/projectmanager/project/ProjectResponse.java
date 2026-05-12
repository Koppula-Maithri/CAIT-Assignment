package com.cait.projectmanager.project;

import java.time.LocalDate;

public record ProjectResponse(
        Long id,
        String title,
        String ownerName,
        String description,
        ProjectStatus status,
        Integer priority,
        LocalDate dueDate
) {
}
