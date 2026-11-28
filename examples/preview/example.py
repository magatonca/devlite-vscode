from dataclasses import dataclass
import re

LABEL = re.compile(r"^[a-z]+(-[a-z]+)?$")

@dataclass(frozen=True)
class Badge:
    name: str

    def valid(self) -> bool:
        """Check the shape of a fixture label."""
        return LABEL.fullmatch(self.name) is not None

print(Badge("orbit").valid())
