import { RESULT_SOURCE } from '../api/verify';
import { Notice } from './Notice';

/*
  Tells the user the results are not about their image while the backend is
  not connected. Shows nothing when RESULT_SOURCE is 'none'.
*/
export function PlaceholderNotice() {
  if (RESULT_SOURCE === 'none') return null;

  if (RESULT_SOURCE === 'example') {
    return (
      <Notice heading="Example results">
        <p>
          The AI models are not connected yet. These results were written by hand for the
          “US Pedestrian Deaths” chart to show how real results will look. No AI produced them,
          and they are not about any other image you upload.
        </p>
      </Notice>
    );
  }

  return (
    <Notice heading="Placeholder results">
      <p>
        The AI models are not connected yet, so these results are not about your image. They
        show where each part of the real results will appear.
      </p>
    </Notice>
  );
}
