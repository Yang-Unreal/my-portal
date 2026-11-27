import { createFileRoute, Link } from "@tanstack/react-router";

import { BrandLogo } from "@/components/brand-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/design")({
  component: DesignPage,
});

const swatches = [
  {
    name: "Brand Chalk",
    hex: "#F4F4ED",
    token: "--brand-chalk",
    className: "bg-brand-chalk text-brand-visor",
  },
  {
    name: "Pure White",
    hex: "#FFFFFF",
    token: "white",
    className: "bg-white text-brand-visor border border-border",
  },
  {
    name: "Paddock Olive",
    hex: "#282C20",
    token: "--brand-olive",
    className: "bg-brand-olive text-brand-chalk",
  },
  {
    name: "Visor Black",
    hex: "#111112",
    token: "--brand-visor",
    className: "bg-brand-visor text-brand-chalk",
  },
  {
    name: "Signal Lemon",
    hex: "#D2FF00",
    token: "--brand-signal",
    className: "bg-brand-signal text-brand-signal-foreground",
  },
  {
    name: "Moss Lemon",
    hex: "#B2C73A",
    token: "--brand-moss",
    className: "bg-brand-moss text-brand-visor",
  },
  {
    name: "Olive Accent",
    hex: "#4B5700",
    token: "--brand-olive-accent",
    className: "bg-brand-olive-accent text-brand-chalk",
  },
];

function SwatchCard({ item }: { item: (typeof swatches)[number] }) {
  return (
    <Card className="p-4">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className={`h-8 w-8 rounded-none ${item.className}`} />
          {item.name}
        </CardTitle>
        <CardDescription>{item.hex}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground font-mono text-xs">{item.token}</p>
      </CardContent>
    </Card>
  );
}

function DesignPage() {
  return (
    <div className="bg-background text-foreground flex flex-col">
      <div className="bg-background border-border border-b px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo width={120} height={25} />
            <span className="text-xs font-medium tracking-wider">Design System · Lando</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <h1 className="mb-6 text-2xl font-semibold">配色系统预览板</h1>

        {/* Color Swatches */}
        <section className="mb-8">
          <h2 className="mb-4 text-lg font-semibold">核心色板</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {swatches.map((item) => (
              <SwatchCard key={item.name} item={item} />
            ))}
          </div>
        </section>

        {/* Light Mode Scene */}
        <section className="mb-8">
          <h2 className="mb-4 text-lg font-semibold">亮色主题实景（默认）</h2>
          <div className="flex flex-col gap-4">
            <Card className="border-border max-w-sm border shadow-sm">
              <CardHeader>
                <CardTitle>Light Mode Card</CardTitle>
                <CardDescription>纯白卡片 + 1px 细边框 + 主深色文字</CardDescription>
              </CardHeader>
              <CardContent className="p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Badge variant="secondary">secondary</Badge>
                  <Badge variant="signal">signal</Badge>
                  <Badge variant="outline">outline</Badge>
                </div>
                <div className="flex items-center gap-3">
                  <Button variant="default">Primary（Olive）</Button>
                  <Button variant="signal">Signal（荧光柠）</Button>
                  <Button variant="outline">Outline</Button>
                </div>
                <div className="mt-4">
                  <Label htmlFor="design-input">输入框</Label>
                  <Input id="design-input" placeholder="Enter text…" />
                </div>
              </CardContent>
            </Card>

            <div className="text-muted-foreground flex items-center gap-4 text-xs">
              <span className="bg-card border-border h-4 w-4 rounded-none border" />
              <span>卡片背景：#FFFFFF</span>
              <span className="bg-brand-olive h-4 w-4 rounded-none" />
              <span>默认按钮：#282C20</span>
              <span className="bg-brand-signal h-4 w-4 rounded-none" />
              <span>信号按钮：#D2FF00</span>
            </div>
          </div>
        </section>

        {/* Dark Mode Scene */}
        <section className="mb-8">
          <h2 className="mb-4 text-lg font-semibold">暗色对比区块（夜间模式节奏）</h2>
          <div className="flex flex-col gap-4">
            <div className="bg-brand-visor border-border/30 max-w-sm rounded-none border p-6">
              <div className="mb-3 flex items-center gap-2">
                <Badge variant="secondary">secondary</Badge>
                <Badge variant="signal">signal</Badge>
                <Badge variant="outline">outline</Badge>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="default">Primary（Chalk）</Button>
                <Button variant="signal">Signal（荧光柠）</Button>
                <Button variant="outline">Outline</Button>
              </div>
              <div className="mt-4">
                <p className="text-brand-moss mb-2 text-xs font-semibold">
                  苔藓暗柠高亮文字（深色背景上使用）
                </p>
                <Label htmlFor="design-input-dark">输入框</Label>
                <Input
                  id="design-input-dark"
                  placeholder="Enter text…"
                  className="bg-brand-visor text-brand-chalk"
                />
              </div>
            </div>

            <div className="text-muted-foreground flex items-center gap-4 text-xs">
              <span className="bg-brand-visor h-4 w-4 rounded-none" />
              <span>最深展示区：#111112</span>
              <span className="bg-brand-olive h-4 w-4 rounded-none" />
              <span>深色对比块：#282C20</span>
              <span className="bg-brand-signal h-4 w-4 rounded-none" />
              <span>信号按钮：#D2FF00</span>
              <span className="bg-brand-moss h-4 w-4 rounded-none" />
              <span>苔藓高亮：#B2C73A</span>
            </div>
          </div>
        </section>

        {/* Return link */}
        <div className="mt-8">
          <Link to="/">
            <Button variant="outline" size="xs">
              ← 返回首页
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
