import { render, screen, fireEvent, act } from "@testing-library/react";
import { AudienceProvider } from "@/components/audience/AudienceContext";
import { AudienceTabs } from "@/components/sections/AudienceTabs";

function Page() {
  return (
    <AudienceProvider>
      <AudienceTabs business={<p id="pain">会社向けの中身</p>} katariai={<p>カタリアイの中身</p>} />
    </AudienceProvider>
  );
}

const panelOf = (text: string) => screen.getByText(text).closest('[role="tabpanel"]');
const katariaiTab = () => screen.getByRole("tab", { name: /^管理職・個人の方/ });
const businessTab = () => screen.getByRole("tab", { name: /^店舗・会社の方/ });

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  window.scrollTo = jest.fn();
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

describe("タブ", () => {
  it("左が個人向け、右が会社向け", () => {
    render(<Page />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs[0]).toHaveTextContent("管理職・個人の方");
    expect(tabs[1]).toHaveTextContent("店舗・会社の方");
  });

  it("住所に何もなければ、最初は個人向けのタブ。会社向けの中身も HTML には残る（隠すだけ）", () => {
    render(<Page />);
    expect(katariaiTab()).toHaveAttribute("aria-selected", "true");
    expect(panelOf("カタリアイの中身")).not.toHaveAttribute("hidden");
    expect(panelOf("会社向けの中身")).toHaveAttribute("hidden");
  });

  it("#katariai でも個人向けのタブ", () => {
    window.history.replaceState(null, "", "/#katariai");
    render(<Page />);
    expect(katariaiTab()).toHaveAttribute("aria-selected", "true");
  });

  it("#business や #pain など会社向けの欄を指す住所では、会社向けのタブを開いて、その欄まで動く", () => {
    window.history.replaceState(null, "", "/#pain");
    render(<Page />);
    expect(businessTab()).toHaveAttribute("aria-selected", "true");
    expect(panelOf("会社向けの中身")).not.toHaveAttribute("hidden");
    act(() => {
      jest.advanceTimersByTime(200);
    });
    expect(window.scrollTo).toHaveBeenCalled();
  });

  it("タブを押すと切り替わり、住所の末尾も変わる（会社向けは #business、個人向けは何もなし）", () => {
    render(<Page />);
    fireEvent.click(businessTab());
    expect(panelOf("会社向けの中身")).not.toHaveAttribute("hidden");
    expect(window.location.hash).toBe("#business");
    fireEvent.click(katariaiTab());
    expect(panelOf("カタリアイの中身")).not.toHaveAttribute("hidden");
    expect(window.location.hash).toBe("");
  });

  it("あとから住所の末尾が会社向けの欄に変わっても切り替わる（ページ内のリンクなど）", () => {
    render(<Page />);
    act(() => {
      window.history.replaceState(null, "", "/#pain");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(panelOf("会社向けの中身")).not.toHaveAttribute("hidden");
  });
});

describe("入口の帯は置かない", () => {
  it("帯のボタンも、入口の見出しもない（すぐ下のタブで分ける）", () => {
    render(<Page />);
    expect(screen.queryByRole("button", { name: /仕組みづくり|カタリアイ/ })).toBeNull();
    expect(screen.queryByText("ミラゲル ― 未来につなげる")).toBeNull();
  });

  it("タブに、何のサービスかも書く（個人の方はカタリアイ）", () => {
    render(<Page />);
    expect(businessTab()).toHaveTextContent("仕組みづくり");
    expect(katariaiTab()).toHaveTextContent("カタリアイ");
  });
});
