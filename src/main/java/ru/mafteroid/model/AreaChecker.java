package ru.mafteroid.model;

import java.util.Arrays;
import java.util.List;

public class AreaChecker {

    private static final List<Integer> ALLOWED_X = Arrays.asList(-3, -2, -1, 0, 1, 2, 3, 4, 5);

    public static boolean checkRange(double x, double y, double r) {
        if (Double.isNaN(x) || Double.isNaN(y) || Double.isNaN(r)) {
            return false;
        }

        if (x != Math.rint(x) || !ALLOWED_X.contains((int) x)) {
            return false;
        }

        if (y < -3 || y > 3) {
            return false;
        }

        if (r <= 0 || r > 5) {
            return false;
        }

        return true;
    }

    public static boolean checkHit(double x, double y, double r){
        return square(x,y,r) || circle(x,y,r) || triangle(x,y,r);
    }

    private static boolean square(double x, double y, double r) {
        return x >= 0 && x <= r && y >= 0 && y <= r/2;
    }

    private static boolean circle(double x, double y, double r) {
        return x >= 0 && y <= 0 && (x * x + y * y) <= (r/2.0) * (r/2.0);
    }

    private static boolean triangle(double x, double y, double r) {
        return x <= 0 && y <= 0 && y >= (-x - r/2.0);
    }
}