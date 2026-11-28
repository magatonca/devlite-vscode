#[derive(Debug)]
struct Badge<'a> {
    title: &'a str,
    points: u16,
}

impl Badge<'_> {
    fn label(&self) -> String {
        format!("{} [{}]", self.title, self.points)
    }
}

fn main() {
    let badge = Badge { title: "Orbit", points: 8 };
    println!("{}", badge.label());
}
