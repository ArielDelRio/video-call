import { Box, BoxProps } from "@mui/material";
import { ContainerStyles } from "../components/Container/styles";
import { Container } from "../components/Container/Container";

interface LayoutProps {
  children: React.ReactNode;
  styles?: ContainerStyles;
}

export const Layout = ({ children, styles }: LayoutProps) => {
  return <Container styles={styles}>{children}</Container>;
};

Layout.Top = ({ children }: { children: React.ReactNode }) => {
  return <Box flex={"0 1 auto"}>{children}</Box>;
};

Layout.View = ({
  children,
  styles,
}: {
  children: React.ReactNode;
  styles?: BoxProps;
}) => {
  return (
    <Box height={"100%"} textAlign={"center"} {...styles}>
      {children}
    </Box>
  );
};

Layout.Bottom = ({ children }: { children: React.ReactNode }) => {
  return <Box flex={"0 1 auto"}>{children}</Box>;
};

export default Layout;
