FROM ruby:3.0-slim

RUN apt update \
    && apt -y install build-essential gcc bash cmake git
RUN gem update --system \
    && gem install bundler rake jekyll

EXPOSE 4000

WORKDIR /srv/jekyll

COPY . /srv/jekyll/
RUN bundle install

CMD [ "bundle", "exec", "jekyll", "serve", "-P", "4000", "-H", "0.0.0.0" ]
