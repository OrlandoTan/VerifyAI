import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '../components/Button';
import { FormError } from '../components/FormError';
import { ImagePreview } from '../components/ImagePreview';
import { Notice } from '../components/Notice';
import { PageHeading } from '../components/PageHeading';
import { StatusRegion } from '../components/StatusRegion';
import {
  ALLOWED_TYPES,
  ALLOWED_TYPES_TEXT,
  MAX_SIZE_MB,
  validateImage,
} from '../utils/validateImage';

interface UploadScreenProps {
  file: File | null;
  previewUrl: string | null;
  focusHeading: boolean;
  onFileChange: (file: File | null) => void;
  onAnalyse: () => void;
}

export function UploadScreen({
  file,
  previewUrl,
  focusHeading,
  onFileChange,
  onAnalyse,
}: UploadScreenProps) {
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  // Errors only appear after the first submit (no errors while the user is still filling in).
  const fileError = submitted ? validateImage(file) : null;
  const consentError = submitted && !consent ? 'Tick the box to confirm you understand.' : null;

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const chosen = event.target.files?.[0] ?? null;
    onFileChange(chosen);
    setAnnouncement(chosen ? `${chosen.name} selected.` : 'No file selected.');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const hasFileError = validateImage(file) !== null;

    if (hasFileError || !consent) {
      // flushSync renders the error messages NOW, so that when focus moves to
      // the field, the screen reader reads the field together with its error.
      flushSync(() => setSubmitted(true));
      (hasFileError ? fileRef : consentRef).current?.focus();
      return;
    }

    onAnalyse();
  }

  return (
    <>
      <PageHeading focusOnMount={focusHeading}>Upload a graph or chart</PageHeading>
      <p className="mt-4 text-lg">
        Two AI models describe your image separately. VerifyAI then shows where they agree,
        where they disagree, and what is uncertain.
      </p>
      <p className="mt-2 text-muted">This prototype supports selected graphs and charts.</p>

      <form noValidate onSubmit={handleSubmit} className="mt-8">
        <div className="rounded-lg border border-border bg-white p-6">
          {/* A heading here lets screen-reader users jump straight to the upload with H. */}
          <h2 className="text-xl font-bold">Choose an image</h2>
          <label htmlFor="image-file" className="mt-3 block font-bold">
            Image file
          </label>
          <p id="image-file-hint" className="mt-1 text-muted">
            {ALLOWED_TYPES_TEXT}, up to {MAX_SIZE_MB} MB.
          </p>
          {fileError && <FormError id="image-file-error">{fileError}</FormError>}
          <input
            ref={fileRef}
            id="image-file"
            name="image-file"
            type="file"
            accept={ALLOWED_TYPES.join(',')}
            aria-invalid={fileError ? true : undefined}
            aria-describedby={fileError ? 'image-file-hint image-file-error' : 'image-file-hint'}
            onChange={handleFileChange}
            className={`mt-3 block w-full rounded-lg border-2 p-2 file:mr-4 file:min-h-11 file:cursor-pointer file:rounded-md file:border-2 file:border-primary file:bg-white file:px-4 file:font-bold file:text-primary hover:file:bg-soft-blue ${fileError ? 'border-error' : 'border-input-border'}`}
          />
          {file && previewUrl && !validateImage(file) && (
            <ImagePreview src={previewUrl} fileName={file.name} />
          )}
        </div>

        <Notice heading="Before you continue">
          <p id="consent-hint">
            Your image will be sent to external AI providers to be analysed. VerifyAI does not
            save it. Do not upload images with personal, private or sensitive information.
          </p>
        </Notice>

        <div className="mt-6">
          {consentError && <FormError id="consent-error">{consentError}</FormError>}
          <div className="mt-2 flex items-start gap-3">
            <input
              ref={consentRef}
              id="consent"
              name="consent"
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              aria-invalid={consentError ? true : undefined}
              aria-describedby={consentError ? 'consent-hint consent-error' : 'consent-hint'}
              className="mt-1 size-6 shrink-0 cursor-pointer accent-primary"
            />
            <label htmlFor="consent" className="cursor-pointer font-bold">
              I understand that my image will be sent to external AI providers.
            </label>
          </div>
        </div>

        <div className="mt-8">
          <Button type="submit">Analyse image</Button>
        </div>
      </form>

      <StatusRegion message={announcement} visible={false} />
    </>
  );
}
