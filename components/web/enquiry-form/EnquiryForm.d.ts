/**
 * Enquiry section from the live site, built from Input and Button. Light (service
 * pages): eyebrow, lead clamp(22,2vw,30), sub line; right column chips (Button sm,
 * solid when picked, outline otherwise), fields, sapphire Button lg. Dark (landing
 * request): eyebrow, mixed-weight H2, lead, sub; dark Inputs, chips (primary /
 * ghostDark), green Button lg plus a note. Submitting shows an inline success state.
 */
export interface EnquiryFormProps {
  id?: string;
  ground?: 'light' | 'dark';
  eyebrow?: string;
  /** Optional H2 lines (dark request variant). */
  title?: string | string[];
  titleLight?: string;
  lead?: string;
  sub?: string;
  chipsLabel?: string;
  /** Single-pick chips. [] hides them. */
  options?: string[];
  fields?: Array<{ label: string; placeholder?: string; type?: string }>;
  submitLabel?: string;
  /** Short line beside the submit button. */
  note?: string;
  successTitle?: string;
  successBody?: string;
  style?: React.CSSProperties;
}

export declare function EnquiryForm(props: EnquiryFormProps): JSX.Element;
