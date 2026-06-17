import { ReactComponent as Blog } from 'assets/book.svg'
import { ReactComponent as Discord } from 'assets/discord.svg'
import { ReactComponent as GitHub } from 'assets/github.svg'
import { ReactComponent as Help } from 'assets/medium.svg'
import { ReactComponent as Twitter } from 'assets/twitter.svg'
import styled from 'styled-components/macro'

const FooterWrapper = styled.div`
  ${({ theme }) => theme.flexRowNoWrap}
  width: 100%;
  justify-content: center;
  position: flex;
  padding-bottom: 40px;
`

const FooterItem = styled.a`
  margin-left: 0.5rem;
  margin-right: 0.5rem;
  fill: ${({ theme }) => theme.deprecated_black};
  stroke: ${({ theme }) => theme.deprecated_black};
  :hover {
    fill: ${({ theme }) => theme.deprecated_text3};
    stroke: ${({ theme }) => theme.deprecated_text3};
  }
`

export default function Footer() {
  return (
    <FooterWrapper>
      <FooterItem target="_blank" href="https://mosquitos-finance.gitbook.io/mosquitos.finance-docs" rel="noreferrer">
        <Blog width="28px" height="28px"></Blog>
      </FooterItem>
      <FooterItem target="_blank" href="https://discord.gg/dE9ZYAAdf2" rel="noreferrer">
        <Discord width="28px" height="28px"></Discord>
      </FooterItem>
      <FooterItem target="_blank" href="https://twitter.com/Mosquitos_Fin" rel="noreferrer">
        <Twitter width="28px" height="28px"></Twitter>
      </FooterItem>
      <FooterItem target="_blank" href="https://github.com/MosquitosFinanceOfficial" rel="noreferrer">
        <GitHub width="28px" height="28px"></GitHub>
      </FooterItem>
      <FooterItem target="_blank" href="https://medium.com/@MosquitosFinance" rel="noreferrer">
        <Help width="28px" height="28px"></Help>
      </FooterItem>
    </FooterWrapper>
  )
}
