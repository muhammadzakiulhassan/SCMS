create table departments(
    dep_no BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    dep_code varchar(20) NOT NULL unique check (trim(dep_code)<>'' and dep_code=upper(dep_code)),
    dep_name varchar(50) NOT NULL unique check (trim(dep_name)<>''),
    dep_loc varchar(50) NOT NULL check(trim(dep_loc)<>'')
);


insert into departments(dep_code,dep_name,dep_loc)