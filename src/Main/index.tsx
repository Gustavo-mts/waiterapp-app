import { Categories } from "../components/Categories";
import { Header } from "../components/Header";
import { Menu } from "../components/Menu";

import {
  CategoriesContainer,
  Container,
  Footer,
  FooterContainer,
  MenuContainer
} from "./styles";

export function Main() {
  return (
    // eslint-disable-next-line react/react-in-jsx-scope
    <>
      <Container>
        <Header />

        <CategoriesContainer>
          <Categories />
        </CategoriesContainer>

        <MenuContainer>
          <Menu />
        </MenuContainer>
      </Container>

      <Footer>
        <FooterContainer></FooterContainer>
      </Footer>
    </>
  );
}
