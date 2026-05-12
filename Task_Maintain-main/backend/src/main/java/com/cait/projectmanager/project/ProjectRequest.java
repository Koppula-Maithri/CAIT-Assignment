package com.cait.projectmanager.project;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record ProjectRequest(
        @NotBlank(message = "Title is required")
        String title,

        @NotBlank(message = "Owner name is required")
        @Size(max = 120, message = "Owner name must be 120 characters or fewer")
        String ownerName,

        @Size(max = 1000, message = "Description must be 1000 characters or fewer")
        String description,

        @NotNull(message = "Status is required")
        ProjectStatus status,

        @NotNull(message = "Priority is required")
        @Min(value = 1, message = "Priority must be between 1 and 5")
        @Max(value = 5, message = "Priority must be between 1 and 5")
        Integer priority,

        @NotNull(message = "Due date is required")
        LocalDate dueDate
) {
}
