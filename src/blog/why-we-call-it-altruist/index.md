---
title: "Why we call it Altruist"
date: 2026-12-23
published: true
locale: "en"
cover_image: ./images/cover.webp
description: "Altruism and privacy by design: a philosophy of technology that brings together personal well-being, respect for individual freedom, and a contribution to the common good."
abstract: "The name Altruist comes from a simple idea: looking after your own air can also become a contribution to a public map that other people can use."
tags: ["altruist", "privacy", "open-data", "air-quality"]
author: ""
---

**Altruism & Privacy by Design.**

A philosophy of technology that brings together personal well-being, respect for individual freedom and a contribution to the common good.

## How it all began

The name Altruist grew out of an idea that long preceded the device itself: to create a public air quality map based on open, secure and verifiable data. A map that people could build together by voluntarily sharing their own measurements.

In 2017–2018, our team conducted its first air quality monitoring experiments at a playground in an industrial city. When we presented our findings, we encountered an unexpected challenge. Rather than discussing the measurements themselves, people questioned their reliability and independence. Making data accessible was not enough; we also needed to establish a basis for trust.

Inspired by the citizen-led [Sensor.Community](https://sensor.community/) network, we began developing our own approach to open monitoring. By 2021, an initiative to create an open environmental data repository and a prototype of [sensors.social](/) had emerged. From 2022 to 2025, we worked on developing our own device, designed to be accessible for everyday use.

The idea of an independent public map gradually took physical form in the Altruist sensor. Read more about the [history of the project](/altruist-timeline/).

![Altruist timeline from the first playground measurements in 2017 to the road to market](./images/1.webp)

## Why our environment matters to our health

We can choose what we eat and track our physical activity and sleep, but our environment affects us continuously — at home, at work, at school and outdoors. Yet air quality and noise exposure are not always easy to assess objectively through our own senses.

According to the [World Health Organization (WHO)](<https://www.who.int/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health>), in 2019, 99% of the world's population lived in places where air quality did not meet WHO guideline levels.

[Air pollution takes many forms](https://www.who.int/news-room/spotlight/how-air-pollution-is-destroying-our-health/). Airborne particles (PM2.5 and PM10), generated, for example, by fuel combustion and road traffic, can penetrate deep into the respiratory tract. Long-term exposure to these particles increases the risk of respiratory and cardiovascular diseases.

Indoor air quality is just as important. Rising CO₂ levels in occupied rooms can indicate [inadequate ventilation](https://www.hse.gov.uk/Ventilation/using-co2-monitors.htm). Monitoring this parameter helps us better understand the indoor environment of a bedroom, a child's room or a workspace and make more informed decisions about ventilation.

Another often overlooked factor is noise pollution. According to the [European Environment Agency (EEA)](https://www.eea.europa.eu/en/analysis/publications/environmental-noise-in-europe-2025), more than one in five people in Europe are exposed to transport noise at levels considered harmful to health. [Long-term noise exposure](https://www.eea.europa.eu/en/about/contact-us/faqs/how-does-environmental-noise-pollution-impact-my-health) can disrupt sleep, increase stress, raise the risk of cardiovascular disease and adversely affect cognitive development in children.

Caring for our health starts with understanding the environment we live in. Measurements help us learn more about it and make informed decisions about our comfort and well-being. And when we choose to share that knowledge, it becomes useful to others as well.

![A balcony sensor sharing noise, particles and temperature with people nearby and with the sensors.social map](./images/2.webp)

## Personal benefit. Collective impact

Altruism is generally understood as selfless concern for others. But does caring for others necessarily mean setting aside our own interests?

Imagine someone installing an Altruist at home. They want to better understand the conditions in their bedroom, CO₂ levels in their child's room, the concentration of fine particles outdoors or the level of urban noise. By comparing indoor and outdoor measurements, they can make more informed decisions about when to ventilate their home. They are taking care of themselves and their family.

If they choose to share their outdoor measurements on [sensors.social](/), that same information can also benefit others: neighbours, parents, local communities, scientists and researchers. There is no need to buy another device or do any additional work — the sensor already collects the data. All it takes is the choice to share.

This is the original meaning behind the name Altruist. Looking after our own health can naturally become a contribution to the common good. One device helps its owner; many independent devices together build shared knowledge.

## Trust built into the technology

An open map is valuable only if people understand where its data comes from and can verify its origin. That is why we care not only about making measurements accessible, but also about protecting their integrity.

When data is sent to our open network, the device digitally signs each transmission of measurements, including its timestamp, using its own key. The server verifies the signature and checks that the device is authorised to participate in the network; data with invalid signatures is rejected. Network servers group the accepted measurements into batches and record their cryptographic fingerprints in an open, decentralised ledger. This makes it possible to verify the origin of the data and check that a published batch has not been altered since its fingerprint was recorded, without relying solely on trust in the manufacturer.

A digital signature verifies the origin and integrity of a record, but does not in itself guarantee the accuracy of the physical measurement. Sensor characteristics, installation conditions, measurement quality and comparison with other sources all remain important. Openness makes it possible to investigate, evaluate and improve the data.

The architecture is described in more detail in our article on [Altruist's end-to-end openness](/blog/altruist-open-end-to-end/).

![Altruist devices and the sensors.social map, with the path from a signed reading to the public blockchain](./images/3.webp)

## Altruism & Privacy by Design

Altruism cannot be forced. The opportunity to help others should never come at the expense of an individual's right to privacy, freedom of choice and digital independence.

Altruist works first and foremost for its owner. The devices can operate locally, without requiring a connection to the manufacturer's cloud. They have their own web interfaces and support Home Assistant integration. Users decide for themselves how to use the technology, where to store their measurements and which data they want to make public.

During the initial setup of Altruist Insight, the Publish to Map section lets the owner choose which types of measurements are sent to the public map or disable transmission entirely. Measurements that are not published remain available locally and are displayed on the device's screen. The owner also sets the sensor's coordinates themselves.

For those who want to use the online map while keeping individual measurements private, the additional Encrypt Map Values feature is available. Selected values are encrypted on the device itself using AES-256-GCM before transmission. They are not published in plaintext, and the owner needs the corresponding key or a device backup to view them. Neither the network servers nor the project team possess the key needed to decrypt these values.

It is important to distinguish between private measurements and data that is available to everyone on the open map. It is the openly published measurements that become a shared resource, accessible to others and capable of being preserved in independent copies. The choice of which information to publish, including the sensor's location, should therefore remain an informed decision made by its owner.

We call this approach Altruism & Privacy by Design: the opportunity to contribute voluntarily to the common good and respect for privacy are built into the very architecture of the technology.

![Publish to Map: the owner chooses which measurements are shared, and unpublished readings stay on the device](./images/4.webp)

## Openness as a form of collaboration

The philosophy of altruism applies not only to the people who use our devices, but also to us as the creators of the technology. We share not just the results of our work, but also the knowledge that made them possible.

Under open licences, we publish circuit schematics and manufacturing files, component specifications, enclosure models, the source code of the devices, server infrastructure and map, as well as data that owners have voluntarily shared.

This enables other developers to study the technology, create their own solutions, adapt it to local conditions, verify how the system works and develop it independently of our team. For us, technological openness is a natural way to collaborate.

![The open hardware repository beside a diagram of every open layer, from the board to the published data](./images/5.webp)

## Respect for people and their resources

We want the device you purchase to remain truly yours. You should be able to use it for as long as possible, repair it, modify it and adapt it to your own needs.

Open documentation and the ability to replace individual components help extend a device's lifespan. We make 3D models openly available on [MakerWorld](https://makerworld.com/en/@Robonomics_3D/upload) so that users can print their own parts, modify their devices and adapt them to their needs. When necessary, an individual part can be replaced instead of buying a new sensor.

For DIY enthusiasts, this also provides the opportunity to build their own projects using our open technical documentation.

Respect for people is also reflected in how we organise the project itself. When someone purchases an Altruist, they receive a tool for understanding and caring for their environment without a mandatory subscription. Device sales help support development and the open infrastructure, while sharing measurements on the public map remains voluntary and free of charge. Our business model is not based on selling user data.

To us, the opportunity to benefit others should never become an additional cost or a condition for using the technology.

![Altruist parts on MakerWorld: print a replacement, or buy the printed part](./images/6.webp)

## Air quality data as a public good

Air knows no borders. Information about its quality can become a shared resource too. The more independent sources of measurements we have, and the better their geographical coverage and data quality, the more opportunities we have to detect changes, understand local conditions and complement official monitoring.

[Our long-term mission](/blog/open-air-dataset-mission/) is to help build a global, open environmental dataset through the voluntary participation of individuals. It can benefit people regardless of whether they own a device: researchers, educational institutions, developers, municipalities and everyday residents. Openly published measurements are available under the Open Database Licence (ODbL 1.0).

Everyone who chooses to contribute adds another point to our shared map. Anyone can explore it at [sensors.social](/).

![An Altruist Insight and a pink Altruist on the world map, with the line Measure locally. Share openly.](./images/7.webp)

## Why Altruist?

Because caring for ourselves can become a way of caring for others. Because knowledge about the environment we all share can belong to everyone. And because technology can bring people together without taking away their freedom or independence.

We believe altruism can be not only a human choice but also a principle of technology design. Altruism by Design means building the opportunity to create public value into the technology itself. Privacy by Design means respecting individual freedom and privacy, without which genuine altruism is impossible.

Altruist is our attempt to bring this philosophy to life.

**Measure locally. Share openly.**
