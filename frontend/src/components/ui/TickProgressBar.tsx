import React from 'react';

interface TickProgressBarProps {
  completed: number;
  total: number;
  percent: number;
  ticksCount?: number;
}

export const TickProgressBar: React.FC<TickProgressBarProps> = ({
  completed,
  total,
  percent,
  ticksCount = 20,
}) => {
  const filledCount = Math.max(0, Math.min(ticksCount, Math.round((percent / 100) * ticksCount)));

  return (
    <div className="my-gutter-sm">
      <div className="flex items-end gap-1 h-6" aria-label={`${percent}% course progress`}>
        {Array.from({ length: ticksCount }).map((_, idx) => {
          const isCurrent = idx === filledCount - 1 && percent < 100;
          const isFilled = idx < filledCount;
          if (isCurrent) {
            return (
              <div
                key={idx}
                className="w-1.5 h-6 bg-muted-burgundy border border-antique-brass-gold rounded-sm"
              />
            );
          }
          return (
            <div
              key={idx}
              className={`w-1.5 h-4 rounded-sm ${
                isFilled ? 'bg-antique-brass-gold' : 'bg-warm-parchment/20'
              }`}
            />
          );
        })}
      </div>
      <div className="flex justify-between mt-gutter-xs font-body text-body-sm text-warm-parchment/75 tabular-nums">
        <span>
          Page {completed} of {total}
        </span>
        <span>{percent}% read</span>
      </div>
    </div>
  );
};
