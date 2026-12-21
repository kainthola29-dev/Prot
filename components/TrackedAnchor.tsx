"use client";

import React from "react";
import { trackEvent, GtagEventParams } from "@/lib/gtag";

interface TrackedAnchorProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: string;
  eventParams?: GtagEventParams;
  children: React.ReactNode;
}

export function TrackedAnchor({
  eventName,
  eventParams,
  onClick,
  children,
  ...props
}: TrackedAnchorProps) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackEvent(eventName, {
          link_url: props.href,
          ...eventParams,
        });
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
