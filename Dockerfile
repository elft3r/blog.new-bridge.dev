FROM ruby:2-alpine

RUN apk add --no-cache build-base gcc bash cmake git
RUN gem install bundler rake jekyll

EXPOSE 4000

WORKDIR /srv/jekyll

COPY . /srv/jekyll/
RUN bundle install

CMD [ "bundle", "exec", "jekyll", "serve", "-P", "4000", "-H", "0.0.0.0" ]
