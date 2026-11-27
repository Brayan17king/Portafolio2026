<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watchEffect } from "vue";
import gsap from "gsap";
import { locale } from "../../../i18n/store";
import { LOCALE_DEFAULT } from "../../../i18n/constants";
import { t } from "../../../i18n/utils/translate";
import { BREAKPOINTS } from "../../../utils/sizes";
import { Vector3 } from "three";
import ProjectedElement from "../../../components/ProjectedElement.vue";
import TechIcon from "../../../components/icons/TechIcon.vue";
import { TECH_ICONS } from "../../../utils/techIcons";
import { contrastRatio } from "../../../utils/color";

import type { Locale } from "../../../i18n/types";

const point = new Vector3(0.75, 2.75, 6.75);

const wrapperRef = ref<HTMLDivElement | null>(null);
let matchMedia: gsap.MatchMedia | null = null;

const emit = defineEmits<{
  "timeline:created": [timeline: gsap.core.Timeline];
}>();

watchEffect((onInvalidate) => {
  const wrapperEl = wrapperRef.value;
  if (!wrapperEl) return;

  if (matchMedia) {
    matchMedia.revert();
    matchMedia = null;
  }

  matchMedia = gsap.matchMedia();

  matchMedia.add(
    {
      isMobile: `(max-width: ${BREAKPOINTS.md - 1}px)`,
      isDesktop: `(min-width: ${BREAKPOINTS.md}px)`,
    },
    (context) => {
      const { conditions } = context;
      const { isMobile } = conditions as { isMobile: boolean; isDesktop: boolean };

      const tl = gsap.timeline({ paused: true });

      if (!isMobile) {
        tl.fromTo(
          wrapperEl,
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.4, ease: "none" },
          0,
        );
      } else {
        gsap.set(wrapperEl, { clipPath: "inset(0% 0% 0% 0%)" });
      }

      emit("timeline:created", tl);

      return () => {
        tl.kill();
      };
    },
  );

  onInvalidate(() => {
    if (matchMedia) {
      matchMedia.revert();
      matchMedia = null;
    }
  });
});

onBeforeUnmount(() => {
  if (matchMedia) {
    matchMedia.revert();
  }
});

interface TechCategory {
  label: Record<Locale, string>;
  items: { name: string; icon: string }[];
}

const CATEGORIES: TechCategory[] = [
  {
    label: { en: "Frontend", es: "Frontend" },
    items: [
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Vue", icon: "vuedotjs" },
      { name: "HTML", icon: "html5" },
      { name: "CSS", icon: "css" },
      { name: "Bootstrap", icon: "bootstrap" },
    ],
  },
  {
    label: { en: "Backend", es: "Backend" },
    items: [
      { name: "C#", icon: "csharp" },
      { name: ".NET Core", icon: "dotnet" },
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Python", icon: "python" },
    ],
  },
  {
    label: { en: "Mobile", es: "Móvil" },
    items: [
      { name: "Flutter", icon: "flutter" },
      { name: "Dart", icon: "dart" },
      { name: "Firebase", icon: "firebase" },
    ],
  },
  {
    label: { en: "Data", es: "Datos" },
    items: [
      { name: "SQL Server", icon: "sqlserver" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongodb" },
    ],
  },
  {
    label: { en: "Tools", es: "Herramientas" },
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "GitLab", icon: "gitlab" },
      { name: "Linux", icon: "linux" },
      { name: "Android Studio", icon: "androidstudio" },
    ],
  },
];

// The default icon tile is a 10% white wash over the deep-blue HUD panel
// (--color-hologram-top), which composites to roughly this color. Brand
// marks that are dark or mid-tone (.NET, Flutter, GitHub, Node.js…) disappear
// on it, so those get a light tile instead; bright marks (JavaScript, Linux…)
// keep the translucent one. 3:1 is the WCAG minimum for meaningful graphics.
const HUD_TILE_SURFACE = "#1a4991";
const MIN_ICON_CONTRAST = 3;

const needsLightTile = (icon: string): boolean => {
  const hex = TECH_ICONS[icon]?.hex;
  return hex ? contrastRatio(hex, HUD_TILE_SURFACE) < MIN_ICON_CONTRAST : false;
};

const categories = computed(() => {
  const loc = locale.value ?? LOCALE_DEFAULT;

  return CATEGORIES.map((category) => ({
    label: category.label[loc],
    items: category.items.map((item) => ({ ...item, lightTile: needsLightTile(item.icon) })),
  }));
});
</script>

<template>
  <ProjectedElement :point="point">
    <div ref="wrapperRef" class="box-services">
      <div class="box-services-content">
        <p class="box-services-title">{{ t("services") }}</p>
        <div class="box-services-categories">
          <div class="box-services-category" v-for="category in categories" :key="category.label">
            <p class="box-services-category-title">{{ category.label }}</p>
            <ul class="box-services-category-list">
              <li class="box-services-item" v-for="item in category.items" :key="item.name">
                <span class="box-services-item-icon" :class="{ 'box-services-item-icon-light': item.lightTile }">
                  <TechIcon :name="item.icon" :size="14" />
                </span>
                <span class="box-services-item-name">{{ item.name }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </ProjectedElement>
</template>

<style scoped lang="scss">
.box-services {
  --line-length: min(48px, calc(var(--svw) * 5));

  position: absolute;
  bottom: var(--count-height);
  width: calc(100% - var(--space-outer) * 2);
  left: var(--space-outer);

  @include mixins.landscape {
    width: 480px;
    max-width: calc(var(--svw) * 37);
    padding-left: var(--line-length);
    position: relative;
    left: 0;
    bottom: 0;
    padding-top: 3px;
    transform: translate(0, -50%);
  }

  @include mixins.landscape-large {
    width: 440px;
    max-width: calc(var(--svw) * 36);
  }

  // On short landscape phones a centered box reaches up under the header's
  // "Get in touch" button; sitting it a bit lower keeps the title clear.
  @include mixins.landscape-small {
    transform: translate(0, -35%);
  }

  &::after,
  &::before {
    display: none;

    @include mixins.landscape {
      display: block;
    }
  }

  &::after {
    content: "";
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: 0;
    width: 11px;
    height: 11px;
    background-color: var(--color-cyan-400);
    border-radius: 50%;
  }

  &::before {
    content: "";
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: 0;
    height: 0;
    border-top: var(--stroke-sm) solid var(--color-cyan-400);

    @include mixins.landscape {
      width: var(--line-length);
    }
  }

  &-content {
    container: box-services / inline-size;
    border: var(--stroke-sm) solid var(--color-cyan-400);
    border-radius: var(--radius-md);
    background: linear-gradient(to bottom, var(--color-hologram-top) 0%, var(--color-hologram-bottom) 100%);
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
    padding: var(--space-sm) var(--space-md);

    @include mixins.landscape {
      gap: var(--space-xs);
      padding: var(--space-xs) var(--space-sm);
    }

    @include mixins.landscape-large {
      gap: var(--space-sm);
      padding: var(--space-sm) var(--space-md);
    }
  }

  &-title {
    font-size: var(--font-size-sm);
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    opacity: 0.88;

    @include mixins.landscape-large {
      font-size: var(--font-size-title-xxs);
    }
  }

  &-categories {
    display: flex;
    flex-direction: column;
    gap: 10px;

    @include mixins.landscape-small {
      gap: 6px;
    }
  }

  &-category {
    display: flex;
    flex-direction: column;
    gap: 5px;

    // Short landscape screens can't spare a row per group label, so the label
    // sits inline in front of its chips and the whole group wraps together.
    @include mixins.landscape-small {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px;
    }

    &-title {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--color-cyan-400);

      @include mixins.landscape-small {
        font-size: 8px;
        margin-right: 2px;
      }

      @include mixins.landscape-large {
        font-size: 11px;
      }

      // Portrait tablets have room for the larger size the old grid used.
      @media (orientation: portrait) and (min-width: 840px) {
        font-size: 12px;
      }
    }

    &-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      list-style: none;

      @include mixins.landscape-small {
        display: contents;
      }
    }
  }

  &-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 2px 8px 2px 2px;
    border-radius: 8px;
    background: rgba(92, 224, 255, 0.07);
    border: var(--stroke-sm) solid rgba(92, 224, 255, 0.28);
    transition:
      background-color 0.2s ease,
      border-color 0.2s ease;

    @include mixins.hover {
      &:hover {
        background: rgba(92, 224, 255, 0.14);
        border-color: rgba(92, 224, 255, 0.45);
      }
    }

    @include mixins.landscape-small {
      gap: 4px;
      padding: 2px 6px 2px 2px;
      border-radius: 6px;
    }

    &-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      width: 20px;
      height: 20px;
      border-radius: 5px;
      background: rgba(255, 255, 255, 0.1);
      box-shadow: inset 0 0 0 var(--stroke-sm) rgba(92, 224, 255, 0.2);

      // Light tile for dark brand marks — slightly cyan-tinted so it still
      // reads as part of the hologram rather than a pasted-in white box.
      &-light {
        background: #e8f6ff;
        box-shadow: none;
      }

      @include mixins.landscape-small {
        width: 16px;
        height: 16px;
        border-radius: 4px;

        :deep(svg) {
          width: 11px;
          height: 11px;
        }
      }
    }

    &-name {
      font-size: 11px;
      line-height: 1;
      white-space: nowrap;

      @include mixins.landscape-small {
        font-size: 9px;
      }

      @include mixins.landscape-large {
        font-size: 12px;
      }

      @media (orientation: portrait) and (min-width: 840px) {
        font-size: 12px;
      }
    }
  }
}

// Small phones held sideways (e.g. 667×375): the panel is pinned beside the
// avatar and its inner width drops under ~190px, so five labelled groups wrap
// into ten rows and overflow the screen. There, all chips flow together
// without group labels. (844×390 has ~240px inside and keeps the groups.)
@include mixins.landscape-small {
  @container box-services (max-width: 220px) {
    .box-services-categories {
      flex-direction: row;
      flex-wrap: wrap;
      gap: 4px;
    }

    .box-services-category,
    .box-services-category-list {
      display: contents;
    }

    .box-services-category-title {
      display: none;
    }
  }
}
</style>
