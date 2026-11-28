import styled from 'styled-components'
import { breakpoint } from '../../../../lib'
import { Container } from '../../../ui/layouts/Container'
import { StyledLink } from '../../../ui/Link'
import { Navigation } from '../../Navigation/Navigation'
import { MapComponent } from '../../MapComponent'
import { H2 } from '../../../ui/Typography'
import { useDeviceCheck } from '../../../../lib'
import { TelegramIcon, WhatsappIcon } from '../../SocialIcons'

export const ContactsSection = ({ ...extraProps }) => {
    const { isLaptop, isMobile, isTablet } = useDeviceCheck()
    return (
        <ContactsSectionWrapper {...extraProps}>
            <StyledContainer>
                <SectionTitle large>Контакты</SectionTitle>
                <MapWrapper>
                    <MapComponent />
                </MapWrapper>
                <ContactSectionContainer>
                    <ContactsInfoWrapper>
                        <ContactInfoItem>
                            <ContactInfoTitle>Адрес</ContactInfoTitle>
                            <ContactInfoContent small>
                                196006, г.Санкт-Петербург, вн. тер.г муниципальный округ Московская застава, ул. Коли
                                Томчака, д.28, литера Ц, помещ./офис 1-Н/413
                            </ContactInfoContent>
                        </ContactInfoItem>
                        {/* <ContactInfoItem>
                            <ContactInfoTitle>Соц. сети и мессенджеры</ContactInfoTitle>
                            <ContactInfoContent small>
                                <TelegramIcon />
                                <WhatsappIcon />
                            </ContactInfoContent>
                        </ContactInfoItem> */}
                    </ContactsInfoWrapper>
                    {!isLaptop && (
                        <ContactsInfoWrapper>
                            <ContactInfoItem>
                                <ContactInfoTitle icon={'/static/icons/phone.svg'}>Телефон:</ContactInfoTitle>
                                <ContactInfoContent>
                                    <StyledLink href={'tel:+78126035004'}>+7 (812) 603-50-04</StyledLink>
                                </ContactInfoContent>
                            </ContactInfoItem>

                            <ContactInfoItem>
                                <ContactInfoTitle>Электронная почта:</ContactInfoTitle>
                                <ContactInfoContent>
                                    <StyledLink href={'mailto:sales@elctrade.ru'}>sales@elctrade.ru</StyledLink>
                                </ContactInfoContent>
                            </ContactInfoItem>
                        </ContactsInfoWrapper>
                    )}
                    <ContactsInfoWrapper>
                        {isLaptop && (
                            <>
                                <ContactInfoItem>
                                    <ContactInfoTitle icon={'/static/icons/phone.svg'}>Телефон:</ContactInfoTitle>
                                    <ContactInfoContent>
                                        <StyledLink href={'tel:+78126035004'}>+7 (812) 603-50-04</StyledLink>
                                    </ContactInfoContent>
                                </ContactInfoItem>
                                <ContactInfoItem>
                                    <ContactInfoTitle>Электронная почта:</ContactInfoTitle>
                                    <ContactInfoContent>
                                        <StyledLink href={'mailto:sales@elctrade.ru'}>sales@elctrade.ru</StyledLink>
                                    </ContactInfoContent>
                                </ContactInfoItem>
                            </>
                        )}
                        <Navigation isHeader={false} />
                    </ContactsInfoWrapper>
                </ContactSectionContainer>
            </StyledContainer>
        </ContactsSectionWrapper>
    )
}

const ContactsSectionWrapper = styled.section`
    position: relative;
    background: ${({ theme }) => theme.colors.background};
    overflow: hidden;
    margin-top &::before {
        content: '';
        position: absolute;
        top: -600px;
        left: 0;
        width: 100%;
        height: 100%;
        background-image: url(/static/images/homepage/ellipse-bg2.svg);
        background-size: cover;
        background-position: bottom;
        z-index: 1;
    }
`
const StyledContainer = styled(Container)`
    flex-direction: column;
    padding-bottom: 80px;
    position: relative;
    z-index: 2;

    ${breakpoint.laptop`
        padding: 0;
    `}
`

const ContactSectionContainer = styled.div`
    display: flex;
    justify-content: space-between;
    ${breakpoint.tablet`
        flex-direction: column;
        margin-bottom: 30px;
    `}
`
const ContactsInfoWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    max-width: 400px;
    ${breakpoint.laptop`
        justify-content: flex-start;
        max-width: 100%;
    `}
`

const SectionTitle = styled(H2)`
    margin: 60px 0 50px;
`

const ContactInfoTitle = styled.div`
    position: relative;
    display: inline-block;
    opacity: 0.6;
    margin-bottom: 10px;
    font-weight: 400px;
    text-transform: uppercase;
`
const ContactInfoContent = styled.div`
    font-size: ${({ small }) => (small ? '16px' : '20px')};
`

const ContactInfoItem = styled.div`
    margin-bottom: 30px;
    color: ${({ theme }) => theme.colors.text};
`

const MapWrapper = styled.div`
    width: 100%;
    height: 400px;
    margin-bottom: 20px;
`
