package ru.mafteroid.application.service;

import ru.mafteroid.application.dto.PointRequest;
import ru.mafteroid.application.dto.PointResponse;

import java.util.List;

public interface PointService {
    PointResponse add(PointRequest request, Long userId);
    List<PointResponse> getAll(Long userId);
    void clear(Long userId);
}