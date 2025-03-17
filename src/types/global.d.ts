export {};

declare global {
  type SectionRefs = {
    [key: string]: React.RefObject<HTMLElement | null>
  }
}