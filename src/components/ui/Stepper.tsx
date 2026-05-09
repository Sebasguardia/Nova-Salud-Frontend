import { cn } from '@/utils/cn'

interface Step {
  key:     string
  label:   string
}

interface StepperProps {
  steps:      Step[]
  activeStep: number
  className?: string
}

const Stepper = ({ steps, activeStep, className }: StepperProps) => (
  <div className={cn('flex items-center w-full', className)}>
    {steps.map((step, idx) => {
      const done    = idx < activeStep
      const current = idx === activeStep

      return (
        <div key={step.key} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center gap-1">
            <div className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all',
              done    && 'bg-amber-main dark:bg-amber-gold text-white dark:text-[#0E0E0E]',
              current && 'bg-amber-main/15 dark:bg-amber-gold/20 text-amber-main dark:text-amber-gold border-2 border-amber-main dark:border-amber-gold',
              !done && !current && 'bg-black/5 dark:bg-white/8 text-light-muted dark:text-dark-muted',
            )}>
              {done ? '✓' : idx + 1}
            </div>
            <span className={cn(
              'text-xs whitespace-nowrap',
              current ? 'text-amber-main dark:text-amber-gold font-medium' : 'text-light-muted dark:text-dark-muted',
            )}>
              {step.label}
            </span>
          </div>
          {idx < steps.length - 1 && (
            <div className={cn(
              'flex-1 h-px mx-2 mb-4',
              idx < activeStep ? 'bg-amber-main dark:bg-amber-gold' : 'bg-black/10 dark:bg-white/10',
            )} />
          )}
        </div>
      )
    })}
  </div>
)

export default Stepper