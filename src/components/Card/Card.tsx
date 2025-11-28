"use client";

import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import Image from "next/image";

export interface CardProps {
  /** Card variant: 'default', 'horizontal', 'compact', 'featured', 'social' */
  variant?: "default" | "horizontal" | "compact" | "featured" | "social";
  /** Card title */
  title: string;
  /** Card date - typically in format YYYY.MM.DD */
  date?: string;
  /** Card content/description */
  description?: string;
  /** Optional tag/category/label */
  tag?: string;
  /** Custom tag element */
  tagElement?: ReactNode;
  /** Optional footer area with icons/interactions */
  footer?: ReactNode;
  /** View count */
  viewCount?: number;
  /** Comment count */
  commentCount?: number;
  /** Like count */
  likeCount?: number;
  /** Optional onClick handler for the entire card */
  onClick?: () => void;
  /** Additional className */
  className?: string;
  /** Additional styles */
  style?: React.CSSProperties;
  /** Whether the card is currently highlighted/active */
  isActive?: boolean;
  /** Custom action buttons */
  actions?: ReactNode;
  /** Header background color for featured variant */
  headerColor?: string;
  /** Avatar URL for social variant */
  avatarUrl?: string;
  /** Username for social variant */
  username?: string;
  /** Content image for social variant */
  contentImage?: string;
}

const Card = ({
  variant = "default",
  title,
  date,
  description,
  tag,
  tagElement,
  footer,
  viewCount,
  commentCount,
  likeCount,
  onClick,
  className,
  style,
  isActive = false,
  actions,
  // headerColor,
  avatarUrl,
  username,
  contentImage,
}: CardProps) => {
  // Base card classes
  const cardClasses = twMerge(
    "border rounded-lg overflow-hidden bg-white",
    variant !== "featured" && variant !== "social" && "p-4",
    isActive && "border-blue-500",
    onClick && "cursor-pointer hover:shadow-md transition-shadow",
    variant === "horizontal" && "flex gap-4",
    variant === "compact" && "p-3",
    className,
  );

  // Show default footer with interaction counts if not custom footer provided
  const showDefaultFooter =
    !footer &&
    (viewCount !== undefined ||
      commentCount !== undefined ||
      likeCount !== undefined);

  // Featured card has special structure
  if (variant === "featured") {
    return (
      <div className={cardClasses} style={style} onClick={onClick}>
        <div className="p-4">
          {/* Title and Tag Row */}
          <div className="mb-3 flex flex-wrap items-center justify-start gap-2">
            {/* Tag inline with title for featured card */}
            {tag && !tagElement && (
              <span className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700">
                #{tag}
              </span>
            )}
            <h3 className="font-medium">{title}</h3>
          </div>

          {/* Date display */}
          {date && (
            <div className="mt-2">
              <span className="text-sm text-gray-500">{date}</span>
            </div>
          )}

          {/* Description */}
          {description && <p className="text-gray-600">{description}</p>}

          {/* Custom tag element - only render if provided */}
          {tagElement}

          {(showDefaultFooter || footer || actions) && (
            <div className="mt-4 flex items-center justify-between">
              {footer || (
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  {viewCount !== undefined && (
                    <span className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-1 h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                      {viewCount}
                    </span>
                  )}
                  {commentCount !== undefined && (
                    <span className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-1 h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                        />
                      </svg>
                      {commentCount}
                    </span>
                  )}
                  {likeCount !== undefined && (
                    <span className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-1 h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                        />
                      </svg>
                      {likeCount}
                    </span>
                  )}
                </div>
              )}
              {actions && <div className="flex items-center">{actions}</div>}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Social card variant - similar to what's shown in the screenshot
  if (variant === "social") {
    return (
      <div className={cardClasses} style={style} onClick={onClick}>
        <div className="p-4">
          {/* Header with Avatar and User Info */}
          <div className="mb-4 flex items-center">
            {/* Avatar - Show either image or fallback */}
            <div className="mr-3 h-10 w-10 overflow-hidden rounded-full bg-gray-200">
              {avatarUrl ? (
                <Image
                  src={avatarUrl}
                  alt={username || title}
                  fill
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-blue-100 text-blue-500">
                  {/* User icon as fallback when no image */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
              )}
            </div>

            {/* User Info */}
            <div>
              <h3 className="font-medium">{username || title}</h3>
              {date && <span className="text-xs text-gray-500">{date}</span>}
            </div>

            {/* Tag/Badge if available */}
            {tag && !tagElement && (
              <span className="ml-auto rounded bg-blue-100 px-2 py-1 text-xs text-blue-700">
                #{tag}
              </span>
            )}
            {tagElement && <div className="ml-auto">{tagElement}</div>}
          </div>

          {/* Description/Content */}
          {description && (
            <div className="mb-3">
              <p className="text-gray-700">{description}</p>
            </div>
          )}

          {/* Content Image - optional */}
          {contentImage && (
            <div className="mb-4 overflow-hidden rounded-lg">
              <Image
                src={contentImage}
                alt="Content"
                fill
                className="w-full object-cover"
              />
            </div>
          )}

          {/* Interaction Footer */}
          {(showDefaultFooter || footer || actions) && (
            <div className="mt-2 flex items-center justify-between border-t pt-3">
              {footer || (
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  {viewCount !== undefined && (
                    <span className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-1 h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                      {viewCount}
                    </span>
                  )}
                  {commentCount !== undefined && (
                    <span className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-1 h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                        />
                      </svg>
                      {commentCount}
                    </span>
                  )}
                  {likeCount !== undefined && (
                    <span className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-1 h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                        />
                      </svg>
                      {likeCount}
                    </span>
                  )}
                </div>
              )}
              {actions && <div className="flex items-center">{actions}</div>}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cardClasses} style={style} onClick={onClick}>
      <div
        className={
          variant === "horizontal"
            ? "flex flex-grow flex-col justify-between"
            : ""
        }
      >
        {/* Content Section */}
        <div className={variant === "compact" ? "" : "mb-3"}>
          {/* Title and Tag Row */}
          <div className="flex flex-wrap items-center justify-between">
            <h3
              className={`font-medium ${variant === "compact" ? "text-base" : "text-lg"}`}
            >
              {title}
            </h3>

            {/* Default tag - at the top/right of title */}
            {/* {tag && !tagElement && (
              <span className="ml-2 rounded bg-gray-100 px-2 py-1 text-xs text-gray-700">
                #{tag}
              </span>
            )} */}
            {date && !tagElement && (
              <div className="mt-2">
                <span className="text-sm text-gray-500">{date}</span>
              </div>
            )}
          </div>

          {date && tagElement && (
            <div className="mt-2">
              <span className="text-sm text-gray-500">{date}</span>
            </div>
          )}

          {/* Description */}
          {description && (
            <p
              className={`text-gray-600 ${variant === "compact" ? "mt-1 text-sm" : "mt-2"}`}
            >
              {description}
            </p>
          )}

          {/* Date display */}
          {/* {date && (
            <div className="mt-2">
              <span className="text-sm text-gray-500">{date}</span>
            </div>
          )} */}

          {/* Custom tag element - only render if provided */}
          {tagElement}
        </div>

        {/* Footer Section: Custom or Default */}
        {(showDefaultFooter || footer || actions) && (
          <div className="mt-2 flex items-center justify-between">
            {footer || (
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                {viewCount !== undefined && (
                  <span className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mr-1 h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                    {viewCount}
                  </span>
                )}
                {commentCount !== undefined && (
                  <span className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mr-1 h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                      />
                    </svg>
                    {commentCount}
                  </span>
                )}
                {likeCount !== undefined && (
                  <span className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mr-1 h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                      />
                    </svg>
                    {likeCount}
                  </span>
                )}
              </div>
            )}
            {actions && <div className="flex items-center">{actions}</div>}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
