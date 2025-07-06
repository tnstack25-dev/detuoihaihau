/* eslint-disable @typescript-eslint/no-explicit-any */
export {};

declare global {
  type SectionRefs = {
    [key: string]: React.RefObject<HTMLElement | null>
  }

  interface Window {
    gtag: (...args: any[]) => void
  }

  interface IRequest {
    url: string;
    method: string;
    body?: { [key: string]: any };
    queryParams?: any;
    useCredentials?: boolean;
    headers?: any;
    nextOptions?: any;
  }

  // Data type for image in WordPress
interface IWPImage {
  id: number;
  date_created: string;
  date_created_gmt: string;
  date_modified: string;
  date_modified_gmt: string;
  src: string;
  name: string;
  alt: string;
}

interface IWPImage {
  id: number;
  date_created: string;
  date_created_gmt: string;
  date_modified: string;
  date_modified_gmt: string;
  src: string;
  name: string;
  alt: string;
}

}