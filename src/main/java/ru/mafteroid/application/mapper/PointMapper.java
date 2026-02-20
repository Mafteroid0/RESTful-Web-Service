package ru.mafteroid.application.mapper;

import ru.mafteroid.application.dto.PointResponse;
import ru.mafteroid.model.Point;

public final class PointMapper {

    private PointMapper() {
    }

    public static PointResponse toResponse(Point point) {
        return new PointResponse(
                point.getId(),
                point.getX(),
                point.getY(),
                point.getR(),
                point.isHit(),
                point.getCurrentTime(),
                point.getExecutionTime()
        );
    }
}

