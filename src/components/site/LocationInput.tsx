"use client";

import { useId, useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import { matchPlaces, type PlaceSuggestion } from "@/lib/indian-places";

/**
 * Text input with suggestions from a built-in list of Indian cities, states and union territories.
 * No network calls. The value is always plain text: customers can type anything, pick a suggestion, or ignore them.
 */
export function LocationInput({
  id,
  name,
  defaultValue = "",
  placeholder,
  className,
  required,
  autoComplete,
  ...ariaProps
}: {
  id: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
  className?: string;
  required?: boolean;
  autoComplete?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [typed, setTyped] = useState(false); // only suggest after the user types, not for prefilled values
  const listId = useId();

  const items = useMemo<PlaceSuggestion[]>(
    () => (typed && value.trim().length >= 2 ? matchPlaces(value) : []),
    [typed, value],
  );
  const showList = open && items.length > 0;

  function choose(s: PlaceSuggestion) {
    setTyped(false);
    setValue(s.label);
    setOpen(false);
    setActive(-1);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!showList) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a <= 0 ? items.length - 1 : a - 1));
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault(); // pick the suggestion instead of submitting the form
      choose(items[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div className="relative">
      <input
        id={id}
        name={name}
        required={required}
        placeholder={placeholder}
        value={value}
        maxLength={160}
        autoComplete={autoComplete ?? "off"}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={showList}
        aria-controls={listId}
        aria-activedescendant={showList && active >= 0 ? `${listId}-${active}` : undefined}
        onChange={(e) => {
          setTyped(true);
          setValue(e.target.value);
          setActive(-1);
          setOpen(true);
        }}
        onKeyDown={onKeyDown}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className={className}
        {...ariaProps}
      />
      {showList && (
        <div className="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-xl border border-navy-100 bg-white shadow-lift">
          <ul id={listId} role="listbox" className="max-h-72 overflow-y-auto py-1">
            {items.map((s, i) => (
              <li
                key={s.label}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                // mousedown fires before the input's blur, so the pick isn't lost.
                onMouseDown={(e) => {
                  e.preventDefault();
                  choose(s);
                }}
                onMouseEnter={() => setActive(i)}
                className={`flex cursor-pointer items-start gap-2 px-4 py-2.5 text-sm ${i === active ? "bg-gold-100" : ""}`}
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden />
                <span className="min-w-0">
                  <span className="block truncate text-ink">{s.label}</span>
                  <span className="block truncate text-xs text-muted">{s.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
