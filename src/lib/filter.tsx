import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FilterOption<T extends string> = {
  value: T;
  label: string;
};

type FilterProps<T extends string> = {
  label: string;
  value: T;
  options: FilterOption<T>[];
  onChange: (value: T) => void;
};

export function FilterSelect<T extends string>({
  label,
  value,
  options,
  onChange,
}: FilterProps<T>) {
  return (
    <Select
      value={value}
      onValueChange={(next) => {
        if (next !== null && options.some((item) => item.value === next)) {
          onChange(next);
        }
      }}
    >
      <SelectTrigger aria-label={label}>
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        {options.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
