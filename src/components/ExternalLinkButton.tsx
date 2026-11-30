import Button, { type ButtonProps } from "@mui/material/Button";

type ExternalLinkButtonProps = {
  href: string;
  children: string;
  variant?: ButtonProps["variant"];
};

const ExternalLinkButton = ({
  href,
  children,
  variant = "outlined",
}: ExternalLinkButtonProps) => {
  return (
    <Button
      component="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${children} (opens in a new tab)`}
      variant={variant}
    >
      {children}
    </Button>
  );
};

export default ExternalLinkButton;
