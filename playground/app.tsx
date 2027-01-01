import { useEffect, useState, type ReactNode } from "react"
import {
  ArrowRight01Icon,
  Copy01Icon,
  InboxIcon,
  Moon02Icon,
  PlusSignIcon,
  Search01Icon,
  Sun03Icon,
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { Button } from "@ali-rasheed/ui/components/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@ali-rasheed/ui/components/empty"
import { Input } from "@ali-rasheed/ui/components/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@ali-rasheed/ui/components/input-group"
import { Kbd, KbdGroup } from "@ali-rasheed/ui/components/kbd"
import { Slider } from "@ali-rasheed/ui/components/slider"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@ali-rasheed/ui/components/table"
import { Textarea } from "@ali-rasheed/ui/components/textarea"
import { Toggle } from "@ali-rasheed/ui/components/toggle"
import { ToggleGroup, ToggleGroupItem } from "@ali-rasheed/ui/components/toggle-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@ali-rasheed/ui/components/tooltip"

const BUTTON_VARIANTS = ["default", "outline", "secondary", "ghost", "destructive", "link"] as const
const BUTTON_SIZES = ["xs", "sm", "default", "lg"] as const
const ICON_SIZES = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const
const TOGGLE_SIZES = ["sm", "default", "lg"] as const
const SIDES = ["top", "right", "bottom", "left"] as const
const COLORS = [
  ["background", "bg-background"],
  ["foreground", "bg-foreground"],
  ["primary", "bg-primary"],
  ["secondary", "bg-secondary"],
  ["muted", "bg-muted"],
  ["accent", "bg-accent"],
  ["destructive", "bg-destructive"],
  ["border", "bg-border"],
  ["ring", "bg-ring"],
  ["chart-1", "bg-chart-1"],
  ["chart-2", "bg-chart-2"],
  ["chart-3", "bg-chart-3"],
  ["chart-4", "bg-chart-4"],
  ["chart-5", "bg-chart-5"],
] as const
const RELEASES = [
  ["v0.1.0", "Theme and components", 11],
  ["v0.2.0", "Aspekta fallback", 11],
] as const

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section
      aria-label={title}
      className="grid gap-4 border-t py-8 md:grid-cols-[10rem_minmax(0,1fr)]"
    >
      <h2 className="text-sm font-medium">{title}</h2>
      <div className="flex min-w-0 flex-col gap-5">{children}</div>
    </section>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  )
}

export function App() {
  const [dark, setDark] = useState(() => {
    // claude.ai sets data-theme when the page is published as an artifact
    const theme = document.documentElement.dataset.theme
    return theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches
  })
  const [rtl, setRtl] = useState(false)
  const [clicks, setClicks] = useState(0)
  const [volume, setVolume] = useState([40])
  const [align, setAlign] = useState("left")

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    document.documentElement.style.colorScheme = dark ? "dark" : "light"
  }, [dark])
  useEffect(() => {
    document.documentElement.dir = rtl ? "rtl" : "ltr"
  }, [rtl])

  return (
    <main className="mx-auto max-w-4xl px-6 pb-24">
      <header className="flex items-center gap-2 py-6">
        <h1 className="me-auto text-sm font-medium">UI playground</h1>
        <Toggle variant="outline" pressed={rtl} onPressedChange={setRtl}>
          RTL
        </Toggle>
        <Button
          variant="outline"
          size="icon"
          aria-label={dark ? "Use light theme" : "Use dark theme"}
          onClick={() => setDark(!dark)}
        >
          <HugeiconsIcon icon={dark ? Sun03Icon : Moon02Icon} />
        </Button>
      </header>

      <Section title="Colours">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] gap-3">
          {COLORS.map(([name, fill]) => (
            <div key={name} className="flex flex-col gap-1 text-xs text-muted-foreground">
              <div className={`h-10 rounded-md border ${fill}`} />
              {name}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Button">
        <Row label="Variants">
          {BUTTON_VARIANTS.map((v) => (
            <Button key={v} variant={v}>
              {v}
            </Button>
          ))}
        </Row>
        <Row label="Sizes">
          {BUTTON_SIZES.map((s) => (
            <Button key={s} size={s} variant="secondary">
              {s}
            </Button>
          ))}
          {ICON_SIZES.map((s) => (
            <Button key={s} size={s} variant="outline" aria-label={`Add, ${s}`}>
              <HugeiconsIcon icon={PlusSignIcon} />
            </Button>
          ))}
        </Row>
        <Row label="States">
          <Button onClick={() => setClicks(clicks + 1)}>Clicked {clicks}</Button>
          <Button variant="outline">
            Continue
            <HugeiconsIcon icon={ArrowRight01Icon} data-icon="inline-end" className="rtl:rotate-180" />
          </Button>
          <Button disabled>Disabled</Button>
          <Button variant="outline" aria-invalid>
            Invalid
          </Button>
        </Row>
      </Section>

      <Section title="Input">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input aria-label="Name" placeholder="Name" />
          <Input aria-label="File" type="file" />
          <Input aria-label="Disabled input" placeholder="Disabled" disabled />
          <Input aria-label="Invalid input" defaultValue="Invalid" aria-invalid />
        </div>
      </Section>

      <Section title="Textarea">
        <div className="grid gap-3 sm:grid-cols-2">
          <Textarea aria-label="Notes" placeholder="Grows as you type" />
          <Textarea aria-label="Invalid notes" defaultValue="Invalid" aria-invalid />
        </div>
      </Section>

      <Section title="Input group">
        <InputGroup>
          <InputGroupAddon>
            <HugeiconsIcon icon={Search01Icon} />
          </InputGroupAddon>
          <InputGroupInput aria-label="Search" placeholder="Search" />
          <InputGroupAddon align="inline-end">
            <Kbd>/</Kbd>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText dir="ltr">https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput aria-label="Website" defaultValue="example.com" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Copy">
              <HugeiconsIcon icon={Copy01Icon} />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupInput aria-label="Invalid group" defaultValue="Invalid" aria-invalid />
        </InputGroup>
        <InputGroup>
          <InputGroupTextarea aria-label="Message" placeholder="Message" />
          <InputGroupAddon align="block-end">
            <InputGroupText>Markdown works</InputGroupText>
            <InputGroupButton variant="default" className="ms-auto">
              Send
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Section>

      <Section title="Toggle">
        <Row label="Sizes">
          {TOGGLE_SIZES.map((s) => (
            <Toggle key={s} size={s} variant="outline">
              {s}
            </Toggle>
          ))}
          <Toggle aria-label="Bold">
            <HugeiconsIcon icon={TextBoldIcon} />
          </Toggle>
          <Toggle defaultPressed>Pressed</Toggle>
          <Toggle disabled>Disabled</Toggle>
        </Row>
      </Section>

      <Section title="Toggle group">
        <Row label={`One choice: ${align || "none"}`}>
          <ToggleGroup
            aria-label="Alignment"
            variant="outline"
            spacing={0}
            value={align ? [align] : []}
            onValueChange={([v = ""]) => setAlign(v)}
          >
            <ToggleGroupItem value="left">Left</ToggleGroupItem>
            <ToggleGroupItem value="center">Center</ToggleGroupItem>
            <ToggleGroupItem value="right">Right</ToggleGroupItem>
          </ToggleGroup>
        </Row>
        <Row label="Several choices">
          <ToggleGroup aria-label="Formatting" multiple defaultValue={["bold"]}>
            <ToggleGroupItem value="bold" aria-label="Bold">
              <HugeiconsIcon icon={TextBoldIcon} />
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic">
              <HugeiconsIcon icon={TextItalicIcon} />
            </ToggleGroupItem>
            <ToggleGroupItem value="underline" aria-label="Underline">
              <HugeiconsIcon icon={TextUnderlineIcon} />
            </ToggleGroupItem>
          </ToggleGroup>
        </Row>
        <Row label="Vertical">
          <ToggleGroup
            aria-label="Plan"
            orientation="vertical"
            variant="outline"
            spacing={0}
            defaultValue={["month"]}
          >
            <ToggleGroupItem value="month">Monthly</ToggleGroupItem>
            <ToggleGroupItem value="year">Yearly</ToggleGroupItem>
          </ToggleGroup>
        </Row>
      </Section>

      <Section title="Slider">
        <div className="flex max-w-sm flex-col gap-5">
          <div className="text-xs text-muted-foreground">Value: {volume[0]}</div>
          <Slider aria-label="Volume" value={volume} onValueChange={(v) => setVolume([v].flat())} />
          <Slider aria-label="Price range" defaultValue={[20, 70]} />
          <Slider aria-label="Disabled slider" defaultValue={[50]} disabled />
        </div>
      </Section>

      <Section title="Tooltip">
        <Row label="Hover or focus">
          {SIDES.map((side) => (
            <Tooltip key={side}>
              <TooltipTrigger render={<Button variant="outline" />}>{side}</TooltipTrigger>
              <TooltipContent side={side}>
                Save <Kbd>S</Kbd>
              </TooltipContent>
            </Tooltip>
          ))}
        </Row>
      </Section>

      <Section title="Kbd">
        <Row label="Single and group">
          <Kbd>Esc</Kbd>
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Row>
      </Section>

      <Section title="Table">
        <Table>
          <TableCaption>Releases of this package</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Version</TableHead>
              <TableHead>Change</TableHead>
              <TableHead className="text-end">Components</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {RELEASES.map(([version, change, count]) => (
              <TableRow key={version}>
                <TableCell>{version}</TableCell>
                <TableCell>{change}</TableCell>
                <TableCell className="text-end tabular-nums">{count}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={2}>Releases</TableCell>
              <TableCell className="text-end tabular-nums">{RELEASES.length}</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </Section>

      <Section title="Empty">
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <HugeiconsIcon icon={InboxIcon} />
            </EmptyMedia>
            <EmptyTitle>No messages</EmptyTitle>
            <EmptyDescription>New messages show up here.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">Write one</Button>
          </EmptyContent>
        </Empty>
      </Section>
    </main>
  )
}
