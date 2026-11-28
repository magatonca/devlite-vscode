<?php

declare(strict_types=1);

namespace Preview;

final class Badge
{
    public const LIMIT = 3;

    public function label(string $name): string
    {
        // Fixture labels are display text only.
        return 'Badge: ' . strtoupper($name);
    }
}

echo (new Badge())->label('orbit') . PHP_EOL;
