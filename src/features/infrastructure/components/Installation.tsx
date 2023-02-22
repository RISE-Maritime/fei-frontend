import React, { useEffect, useRef } from "react";
import styled from "styled-components/macro";
import {
  faDroplet,
  faBattery,
  faBatteryEmpty,
  faPhone,
  faUpRightFromSquare,
  faClose,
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
import { Grid } from "../../../common/containers";

const ICONS = {
  hydrogen: faDroplet,
  electricity: faBattery,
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

  const expandedInfo = [
    {
      separators: true,
      values: [
        {
          icon: faCircleCheck,
          iconSize: "xs",
          label: t("infrastructure.operational"),
          value: (
            <Value>
              {props.operational ? t("general.yes") : t("general.no")}
            </Value>
          ),
        },
        {
          icon: faCalendarCheck,
          iconSize: "xs",
          label: t("infrastructure.operationalFrom"),
          value: props.operational_from_year ? (
            <Value>{props.operational_from_year}</Value>
          ) : (
            "?"
          ),
        },
        {
          icon: faBatteryEmpty,
          iconSize: "xs",
          label: t("infrastructure.capacity"),
          value: props.capacity ? <Value>{props.capacity}</Value> : "?",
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
          value: props.telephone ? <Value>{props.telephone}</Value> : "?",
        },
        {
          icon: faEnvelope,
          iconSize: "sm",
          label: null,
          value: props.email ? (
            <Value>
              <ExternalLink href={`mailto:${props.email}`}>
                {props.email}
              </ExternalLink>
            </Value>
          ) : (
            "?"
          ),
        },
        {
          icon: faUpRightFromSquare,
          iconSize: "sm",
          label: null,
          value: props.website ? (
            <Value>
              <ExternalLink
                href={`${props.website}`}
                target="_blank"
                rel="noreferrer"
              >
                {props.website}
              </ExternalLink>
            </Value>
          ) : (
            "?"
          ),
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
        <Grid columnsTemplate="10% 90%">
          <InstallationIcon icon={ICONS[props.type]} />
          <Header>{props.name}</Header>
          <HeaderText>
            {translations[`${props.subtype}${props.type}` as string]}
          </HeaderText>
        </Grid>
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
          {expandedInfo.map((section, i) => (
            <Section key={i} separators={section.separators}>
              <Grid columnsTemplate="10% 90%">
                {section.values.map(({ icon, iconSize, label, value }, i) => (
                  <React.Fragment key={`${label}-${value}-${i}`}>
                    <Icon icon={icon} size={iconSize as SizeOptions} />
                    <ValueContainer>
                      {label && <Label>{label}: </Label>}
                      {value}
                    </ValueContainer>
                  </React.Fragment>
                ))}
              </Grid>
            </Section>
          ))}
        </>
      )}
    </Container>
  );
};

const CloseIcon = styled(Icon)`
  position: absolute;
  top: 4px;
  right: 4px;
`;

const ValueContainer = styled.div`
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ExternalLink = styled.a`
  all: unset;
  text-decoration: underline;
  cursor: pointer;
`;

const InstallationIcon = styled(Icon)`
  grid-row-start: span 2;
  color: #019ca6;
`;

const Container = styled.li<{ open: boolean }>`
  position: relative;
  gap: 8px;
  list-style: none;
  display: flex;
  align-items: stretch;
  justify-content: stretch;
  flex-direction: column;
  border: 1px solid ${({ open }) => (open ? "#019ca6" : "#c8c8c8")}; // TODO: ta från tema
  padding-top: 16px;
  padding-bottom: 10px;
  transition: height 5s ease-in-out;
  ${({ open }) =>
    !open &&
    `
        cursor: pointer;
  `}
`;
const Label = styled.label`
  font-family: Lato;
  color: #222222;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 14px;
`;
const Value = styled.span``;

const Section = styled.div<{ separators?: boolean }>`
  box-sizing: border-box;
  ${({ separators }) =>
    separators &&
    `
      padding-top: 8px;
      padding-bottom: 8px;
      border-top: 1px solid #c8c8c8;
      border-bottom: 1px solid #c8c8c8;
  `}
  padding-left: 8px;
  width: 100%;
`;

// TODO: Reusable Text/Header/Label components?
const Header = styled.span`
  color: #000000;
  font-family: Lato;
  font-size: 16px;
  font-weight: bold;
  letter-spacing: 0;
  line-height: 16px;
  padding-bottom: 8px;
`;
const HeaderText = styled.span`
  color: #555555;
  font-family: Lato;
  font-size: 14px;
  letter-spacing: 0;
  line-height: 16px;
`;

export default Installation;
