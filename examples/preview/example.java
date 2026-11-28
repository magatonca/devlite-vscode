record Badge(String title, int points) {
    @Override
    public String toString() {
        return "%s [%d]".formatted(title, points);
    }
}

class Preview {
    public static void main(String[] args) {
        final int points = 8;
        System.out.println(new Badge("Orbit", points));
    }
}
