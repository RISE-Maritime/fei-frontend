import React, { useEffect, useRef } from "react";
import styled from "styled-components/macro";
import {
  faAtom,
  faDroplet,
  faBatteryEmpty,
  faPhone,
  faUpRightFromSquare,
  faClose,
  IconDefinition,
  faPlug,
  faChargingStation,
} from "@fortawesome/free-solid-svg-icons";
import {
  faCalendarCheck,
  faCircleCheck,
  faEnvelope,
} from "@fortawesome/free-regular-svg-icons";
import { useTranslation } from "react-i18next";
import { Icon } from "../../../common/components";
import { SizeOptions } from "../../../theme";
import { InfrastructureInstallation } from "../../../recoil/atoms";
import { Flex } from "../../../common/containers";

const ICONS = {
  "liquid": faDroplet,
  "compressed": faAtom,
  "land current": faPlug,
  "charging": faChargingStation,
};

type Value = {
  separators: boolean;
  values: {
    icon: IconDefinition;
    iconSize: string;
    label: string | null;
    value: number | null | string | React.ReactNode;
  }[];
};

type Props = InfrastructureInstallation & {
  selected: boolean;
  selectInstallation: (id: number) => void;
  deselectInstallation: () => void;
};

const Installation: React.FC<Props> = (props) => {
  const { t } = useTranslation();
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (props.selected) {
      ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [props.selected]);

  const translations: { [key: string]: string } = {
    liquidhydrogen: t("typesubtype.liquidhydrogen"),
    compressedhydrogen: t("typesubtype.compressedhydrogen"),
    chargingelectricity: t("typesubtype.chargingelectricity"),
    "land currentelectricity": t("typesubtype.landcurrentelectricity"),
  };

  const expandedInfo: Value[] = [
    {
      separators: true,
      values: [
        {
          icon: faCircleCheck,
          iconSize: "sm",
          label: t("infrastructure.operational"),
          value: props.operational ? t("general.yes") : t("general.no"),
        },
        {
          icon: faCalendarCheck,
          iconSize: "sm",
          label: t("infrastructure.operationalFrom"),
          value: props.operational_from_year
            ? props.operational_from_year
            : null,
        },
        {
          icon: faBatteryEmpty,
          iconSize: "sm",
          label: t("infrastructure.capacity"),
          value: props.capacity ? props.capacity : null,
        },
      ],
    },
    {
      separators: false,
      values: [
        {
          icon: faPhone,
          iconSize: "sm",
          label: null,
          value: props.telephone ? props.telephone : null,
        },
        {
          icon: faEnvelope,
          iconSize: "sm",
          label: null,
          value: props.email ? (
            <ExternalLink href={`mailto:${props.email}`}>
              {props.email}
            </ExternalLink>
          ) : null,
        },
        {
          icon: faUpRightFromSquare,
          iconSize: "sm",
          label: null,
          value: props.website ? (
            <ExternalLink
              href={`${props.website}`}
              target="_blank"
              rel="noreferrer"
            >
              {props.website}
            </ExternalLink>
          ) : null,
        },
      ],
    },
  ];

  return (
    <Container
      ref={ref}
      open={props.selected}
      onClick={
        props.selected ? undefined : () => props.selectInstallation(props.id)
      }
    >
      <Section>
        <Flex>
          <InstallationIcon icon={ICONS[props.subtype]} $operational={props.operational} />
          <InstallationHeader>
            <Header>{props.name}</Header>
            <HeaderText>
              {translations[`${props.subtype}${props.type}` as string]}
            </HeaderText>
          </InstallationHeader>
        </Flex>
      </Section>
      {props.selected && (
        <>
          <CloseIcon
            aria-label="Close"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              props.deselectInstallation();
            }}
            size="sm"
            icon={faClose}
          />
          {expandedInfo
            .filter((info) => info.values.some((val) => val.value != null))
            .map((section, i) => (
              <Section key={i} separators={section.separators}>
                <Flex column>
                  {section.values
                    .filter(({ value }) => value != null)
                    .map(({ icon, iconSize, label, value }, i) => (
                      <ValueContainer key={`${label}-${value}-${i}`}>
                        <Icon icon={icon} size={iconSize as SizeOptions} />
                        <ValueRow>
                          <Value>
                            {label && <Label>{label}: </Label>}
                            {value}
                          </Value>
                        </ValueRow>
                      </ValueContainer>
                    ))}
                </Flex>
              </Section>
            ))}
        </>
      )}
    </Container>
  );
};

const Container = styled.li<{ open: boolean }>`
  position: relative;
  list-style: none;
  display: flex;
  flex-direction: column;
  border: 1px solid
    ${({ open, theme }) => (open ? theme.colors.primary : "#c8c8c8")}; // TODO: ta från tema
  transition: height 5s ease-in-out;

  ${({ open }) =>
    !open &&
    `
      cursor: pointer;
  `}
`;

const Section = styled.div<{ separators?: boolean }>`
  padding: ${({ theme }) => theme.spacing.sm};

  &:not(:first-child) {
    border-top: 1px solid #c8c8c8;
  }
`;

const CloseIcon = styled(Icon)`
  position: absolute;
  top: 4px;
  right: 4px;
`;

const InstallationIcon = styled(Icon)<{$operational:boolean}>`
  color: ${({$operational, theme}) => $operational ? theme.colors.primary : theme.colors.grey}
`;

const InstallationHeader = styled.div`
  margin-left: ${({ theme }) => theme.spacing.sm};
`;

const ValueContainer = styled(Flex)`
  &:not(:first-child) {
    margin-top: ${({ theme }) => theme.spacing.xs};
  }
`;

const ValueRow = styled.div`
  overflow: hidden;
  text-overflow: ellipsis;
  margin-left: ${({ theme }) => theme.spacing.sm};
`;

const Value = styled.p`
  margin-top: 0;
  margin-bottom: 0;
  font-size: 14px;
`;

const Label = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.black};
`;

const ExternalLink = styled.a`
  color: inherit;

  :hover,
  :focus {
    color: #555;
  }
`;

// TODO: Reusable Text/Header/Label components?
const Header = styled.p`
  color: ${({ theme }) => theme.colors.black};
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
  margin-top: 0;
  margin-bottom: 8px;
`;
const HeaderText = styled.p`
  color: #555555;
  font-size: 14px;
  line-height: 1;
  margin-top: 0;
  margin-bottom: 0;
`;

export default Installation;
