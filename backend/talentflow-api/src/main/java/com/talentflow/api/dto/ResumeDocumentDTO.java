package com.talentflow.api.dto;

import java.time.LocalDateTime;

public class ResumeDocumentDTO {

    public record ResumeDocumentResponse(
            Long id,
            Long candidateId,
            String candidateName,
            String originalFileName,
            String storedFileName,
            String contentType,
            Long fileSizeBytes,
            String parsingStatus,
            LocalDateTime uploadedAt
    ) {}
}
