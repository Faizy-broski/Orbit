/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useCallback } from "react";
import type { FileRejection } from "react-dropzone";
import { useDropzone } from "react-dropzone";
import { Paperclip, UploadCloud, X } from "lucide-react";
import { TOAST_TYPE, setToast } from "@plane/propel/toast";
import { cn } from "@plane/utils";
// hooks
import { useFileSize } from "@/hooks/use-file-size";

type Props = {
  files: File[];
  onChange: (files: File[]) => void;
  disabled?: boolean;
};

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

/** Drag-and-drop area for files to attach once the work item has been created. */
export function IssueModalAttachments(props: Props) {
  const { files, onChange, disabled = false } = props;
  const { maxFileSize } = useFileSize();

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: FileRejection[]) => {
      if (rejectedFiles.length > 0) {
        setToast({
          type: TOAST_TYPE.ERROR,
          title: "Error!",
          message: `Files must be ${maxFileSize / 1024 / 1024}MB or less in size.`,
        });
      }
      if (acceptedFiles.length > 0) onChange([...files, ...acceptedFiles]);
    },
    [files, maxFileSize, onChange]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxSize: maxFileSize,
    multiple: true,
    disabled,
    // keep the dropzone from submitting the form or hijacking typing in the editor
    noKeyboard: true,
  });

  return (
    <div className="space-y-2">
      <div
        {...getRootProps()}
        className={cn(
          "flex h-[52px] cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed px-4 text-caption-sm-regular text-tertiary transition-colors",
          isDragActive ? "border-accent-strong bg-accent-primary/10 text-accent-primary" : "border-subtle"
        )}
      >
        <input {...getInputProps()} />
        <UploadCloud className="size-4 shrink-0" />
        <span>{isDragActive ? "Drop files to attach" : "Drag and drop files here, or click to attach"}</span>
      </div>
      {files.length > 0 && (
        <ul className="space-y-1">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${file.size}-${index}`}
              className="flex items-center justify-between gap-2 rounded-md border border-subtle px-2 py-1 text-caption-sm-regular"
            >
              <span className="flex min-w-0 items-center gap-2">
                <Paperclip className="size-3.5 shrink-0 text-tertiary" />
                <span className="truncate">{file.name}</span>
                <span className="shrink-0 text-tertiary">{formatSize(file.size)}</span>
              </span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                className="shrink-0 text-tertiary hover:text-primary"
                onClick={() => onChange(files.filter((_, i) => i !== index))}
              >
                <X className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
