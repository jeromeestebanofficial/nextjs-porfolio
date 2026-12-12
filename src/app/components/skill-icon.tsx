import type { Skill } from "../content/skills";

export function SkillIcon({ icon: Icon }: Pick<Skill, "icon">) {
  if (typeof Icon !== "string") {
    return <Icon aria-hidden="true" className="size-5 shrink-0" />;
  }

  return (
    <img
      src={Icon}
      alt=""
      aria-hidden="true"
      width={20}
      height={20}
      loading="lazy"
      draggable={false}
      className="size-5 shrink-0 object-contain"
    />
  );
}
